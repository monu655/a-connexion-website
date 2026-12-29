import "./globals.css";
import Widgets from "./widgets";
import Header from "./header";
import Footer from "./footer";
export const metadata = {
  title: "A-CONNEXION Tech International | Recruitment, Staffing, BPO and IT",
  description: "Connecting businesses with global talent, workforce solutions, customer operations and technology expertise.",
};
export const revalidate = 3600;
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@700;800&display=swap" /></head>
      <body><Header />{children}<Footer /><Widgets /></body>
    </html>
  );
}
