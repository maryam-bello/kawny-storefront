/* SERVER ONLY. Never import this from a "use client" file. Secrets are read lazily so a missing var gives a clear error, not a crash at import. */
const env = (k: string) => {
  const v = process.env[k]?.trim();
  if (!v) throw new Error(`Missing environment variable ${k}`);
  return v;
};
export const siteUrl = () =>
  (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(
    /\/$/,
    "",
  );
const base = () => `https://${env("SHOPIFY_STORE_DOMAIN")}`;
const ver = () => process.env.SHOPIFY_API_VERSION?.trim() || "2025-01";
async function run(
  url: string,
  headers: Record<string, string>,
  query: string,
  variables: any,
) {
  const r = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify({ query, variables }),
    cache: "no-store",
  });
  if (!r.ok) throw new Error(`Shopify HTTP ${r.status}`);
  const j = await r.json();
  if (j.errors)
    throw new Error(
      "Shopify GraphQL: " + JSON.stringify(j.errors).slice(0, 400),
    );
  return j.data;
}
/** Storefront API: public catalogue data (products, prices, images). */
/** Storefront API: private server-side access */
export const storefront = (q: string, v: any = {}) =>
  run(
    `${base()}/api/${ver()}/graphql.json`,
    {
      "Shopify-Storefront-Private-Token": env(
        "SHOPIFY_TOKEN"
      ),
    },
    q,
    v,
  );
/** Admin API: creates orders, looks up orders. Needs write_orders + read_orders scopes. */
export const admin = (q: string, v: any = {}) =>
  run(
    `${base()}/admin/api/${ver()}/graphql.json`,
    { "X-Shopify-Access-Token": env("SHOPIFY_ADMIN_TOKEN") },
    q,
    v,
  );

export const envOpt = (k: string) => process.env[k]?.trim() || "";
export const requireEnv = env;

/** Only ever redirect a customer to our own Shopify checkout.
 * Add custom checkout domains to CHECKOUT_DOMAINS (comma separated).
 */
export function checkoutUrlOk(raw: string) {
  try {
    const u = new URL(raw);

    if (u.protocol !== "https:") return false;

    const allowed = [
      envOpt("SHOPIFY_STORE_DOMAIN"),
      ...envOpt("CHECKOUT_DOMAINS")
        .split(",")
        .map((x) => x.trim().toLowerCase())
        .filter(Boolean),
    ].map((x) => x.toLowerCase());

    return allowed.includes(u.hostname.toLowerCase());
  } catch {
    return false;
  }
}
