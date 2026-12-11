export default function robots() {
  return {
    rules: { userAgent: "*", disallow: ["/checkout", "/account", "/track"] },
    sitemap: `${process.env.SITE_URL || "http://localhost:3000"}/sitemap.xml`,
  };
}
