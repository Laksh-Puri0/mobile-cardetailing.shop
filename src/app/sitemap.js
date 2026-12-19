const SITE_URL = "https://mobile-cardetailing.shop";

export default function sitemap() {
  return ["", "/privacy-policy", "/terms-and-conditions"].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
  }));
}
