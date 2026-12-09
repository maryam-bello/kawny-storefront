/* SERVER ONLY. Encrypted (AES-256-GCM) httpOnly cookies. Tokens never reach browser JavaScript. */
import {
  createCipheriv,
  createDecipheriv,
  randomBytes,
  createHash,
} from "crypto";
import { cookies } from "next/headers";
const key = () => {
  const s = process.env.SESSION_SECRET?.trim();
  if (!s || s.length < 32)
    throw new Error("SESSION_SECRET must be at least 32 characters");
  return createHash("sha256").update(s).digest();
};
export const seal = (o: object) => {
  const iv = randomBytes(12),
    c = createCipheriv("aes-256-gcm", key(), iv),
    d = Buffer.concat([c.update(JSON.stringify(o), "utf8"), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), d]).toString("base64url");
};
export const unseal = <T = any>(v?: string): T | null => {
  try {
    if (!v) return null;
    const b = Buffer.from(v, "base64url"),
      d = createDecipheriv("aes-256-gcm", key(), b.subarray(0, 12));
    d.setAuthTag(b.subarray(12, 28));
    return JSON.parse(
      Buffer.concat([d.update(b.subarray(28)), d.final()]).toString("utf8"),
    );
  } catch {
    return null;
  }
};
const base = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
};
export const setCookie = (n: string, v: string, maxAge: number) =>
  cookies().set(n, v, { ...base, maxAge });
export const getCookie = (n: string) => cookies().get(n)?.value;
export const delCookie = (n: string) =>
  cookies().set(n, "", { ...base, maxAge: 0 });
/** CSRF defence for state-changing routes: same-origin + JSON only (SameSite=Lax cookies already block cross-site POST cookies). */
export function sameOrigin(req: Request) {
  const o = req.headers.get("origin"),
    h = req.headers.get("host");
  if (!o || !h) return false;
  try {
    return new URL(o).host === h;
  } catch {
    return false;
  }
}
