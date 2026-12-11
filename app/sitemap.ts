export default function sitemap() {
  const b = process.env.SITE_URL || "http://localhost:3000";
  return [
    "",
    "/products/sirius",
    "/about",
    "/faq",
    "/delivery",
    "/returns",
    "/privacy",
    "/terms",
    "/contact",
  ].map((p) => ({ url: b + p }));
}
