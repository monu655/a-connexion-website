import { getSettings } from "./settings";
import SiteSync from "./site-sync";
import { site } from "./site";
import { siteUrl } from "./url";
import "./globals.css";
import Widgets from "./widgets";
import Header from "./header";
import Footer from "./footer";
export const metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "./" },
  title: { default: "Recruitment, Offshore Staffing, BPO & IT Outsourcing | A-CONNEXION, Navi Mumbai", template: "%s | A-CONNEXION Tech International" },
  description: "A-CONNEXION Tech International, established 2005 in Navi Mumbai, India: recruitment, offshore staffing, call centre, BPO and IT outsourcing services. Discuss your requirement.",
  openGraph: { type: "website", siteName: "A-CONNEXION Tech International", locale: "en" },
};
export const dynamic = "force-dynamic";
export default async function Layout({ children }: { children: React.ReactNode }) {
  const values = await getSettings();
  Object.assign(site, values);
  return (
    <html lang="en">
      <head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@700;800&display=swap" /></head>
      <body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: "A-CONNEXION Tech International", url: siteUrl, logo: `${siteUrl}/img/logo.png`, foundingDate: "2005", email: site.email, telephone: site.phone, address: { "@type": "PostalAddress", streetAddress: "Arenja Arcade Complex, Office No-112, Sector 17, Vashi", addressLocality: "Navi Mumbai", addressRegion: "Maharashtra", postalCode: "400704", addressCountry: "IN" } }).replace(/</g, "\\u003c") }} /><SiteSync values={values} /><Header />{children}<Footer /><Widgets /></body>
    </html>
  );
}
