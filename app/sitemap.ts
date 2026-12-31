import { services } from "./data";
import { siteUrl } from "./url";
export default function sitemap() {
  return ["", "/about", "/services", ...services.map(s => `/services/${s.slug}`), "/careers", "/gallery", "/contact", "/proposal"].map(p => ({ url: siteUrl + p }));
}
