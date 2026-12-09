/* Tiny in-memory limiter. Fine for one server; use Upstash/Redis or your host's WAF when running several instances. */
const hits = new Map<string, number[]>();
export function limited(ip: string, max = 10, windowMs = 60_000) {
  const now = Date.now(),
    a = (hits.get(ip) || []).filter((t) => now - t < windowMs);
  a.push(now);
  hits.set(ip, a);
  return a.length > max;
}
export const ipOf = (req: Request) =>
  req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
