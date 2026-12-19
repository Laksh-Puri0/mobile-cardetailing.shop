export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: "https://mobile-cardetailing.shop/sitemap.xml",
  };
}
