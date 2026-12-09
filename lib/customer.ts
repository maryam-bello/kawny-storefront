/* SERVER ONLY. Shopify Customer Account API (OAuth 2.0 + PKCE). */
import { requireEnv, siteUrl } from "./shopify";
import { seal, unseal, getCookie, setCookie, delCookie } from "./session";
const COOKIE = "ke_sess",
  SCOPE = "openid email customer-account-api:full";
let disc: { at: number; oidc: any; api: string } | null = null;
export async function discover() {
  if (disc && Date.now() - disc.at < 3600_000) return disc;
  const d = requireEnv("SHOPIFY_STORE_DOMAIN");
  const [oidc, api] = await Promise.all([
    fetch(`https://${d}/.well-known/openid-configuration`).then((r) =>
      r.json(),
    ),
    fetch(`https://${d}/.well-known/customer-account-api`).then((r) =>
      r.json(),
    ),
  ]);
  if (!oidc.authorization_endpoint || !oidc.token_endpoint || !api.graphql_api)
    throw new Error("Customer accounts are not enabled on this store");
  disc = { at: Date.now(), oidc, api: api.graphql_api };
  return disc;
}
export const clientId = () => requireEnv("SHOPIFY_CUSTOMER_ACCOUNT_CLIENT_ID");
export const redirectUri = () => `${siteUrl()}/api/auth/callback`;
export const OAUTH_COOKIE = "ke_oauth";
export const scope = SCOPE;
async function token(body: Record<string, string>) {
  const { oidc } = await discover();
  const r = await fetch(oidc.token_endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ client_id: clientId(), ...body }),
    cache: "no-store",
  });
  const j = await r.json();
  if (!r.ok || !j.access_token) throw new Error("Token exchange failed");
  return j;
}
export const exchange = (code: string, verifier: string) =>
  token({
    grant_type: "authorization_code",
    redirect_uri: redirectUri(),
    code,
    code_verifier: verifier,
  });
export function saveSession(t: any) {
  setCookie(
    COOKIE,
    seal({
      at: t.access_token,
      rt: t.refresh_token,
      idt: t.id_token,
      exp: Date.now() + (t.expires_in || 3600) * 1000 - 60_000,
    }),
    60 * 60 * 24 * 30,
  );
}
export const clearSession = () => delCookie(COOKIE);
/** Returns a valid session (refreshing if needed) or null. Call only from route handlers. */
export async function getSession() {
  const s = unseal<{ at: string; rt?: string; idt?: string; exp: number }>(
    getCookie(COOKIE),
  );
  if (!s) return null;
  if (Date.now() < s.exp) return s;
  if (!s.rt) {
    clearSession();
    return null;
  }
  try {
    const t = await token({ grant_type: "refresh_token", refresh_token: s.rt });
    saveSession({
      ...t,
      id_token: t.id_token || s.idt,
      refresh_token: t.refresh_token || s.rt,
    });
    return {
      at: t.access_token,
      rt: t.refresh_token || s.rt,
      idt: t.id_token || s.idt,
      exp: Date.now() + (t.expires_in || 3600) * 1000 - 60_000,
    };
  } catch {
    clearSession();
    return null;
  }
}
export async function customerGql(
  at: string,
  query: string,
  variables: any = {},
) {
  const { api } = await discover();
  const r = await fetch(api, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: at },
    body: JSON.stringify({ query, variables }),
    cache: "no-store",
  });
  if (!r.ok) throw new Error("Customer API error");
  const j = await r.json();
  if (j.errors) throw new Error("Customer API GraphQL error");
  return j.data;
}
