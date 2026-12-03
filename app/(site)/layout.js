import Navbar from "@/components/layouts/Header";
import Footer from "@/components/layouts/Footer";

export const metadata = {
  metadataBase: new URL("https://acf.uthabitiafrica.org"),
  title: "Africa Childcare Forum Uganda 2027 | #ACFUganda2027",
  description:
    "The Africa Promise: Financing Africa’s Childcare Future. Join #ACFUganda2027 at Speke Resort Munyonyo, Kampala, May 17–21, 2027. Register now.",
  openGraph: {
    title: "Africa Childcare Forum Uganda 2027 | #ACFUganda2027",
    description:
      "The Africa Promise: Financing Africa’s Childcare Future. Kampala, Uganda · May 17–21, 2027. #ACFUganda2027",
    url: "https://acf.uthabitiafrica.org",
    siteName: "Africa Childcare Forum Uganda 2027",
    images: [
      {
        url: "/uganda2027/acf-uganda-logo.png",
        alt: "Africa Childcare Forum Uganda 2027 — #ACFUganda2027",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Africa Childcare Forum Uganda 2027 | #ACFUganda2027",
    description:
      "The Africa Promise: Financing Africa’s Childcare Future. Kampala · May 17–21, 2027. Register for #ACFUganda2027.",
    images: ["/uganda2027/acf-uganda-logo.png"],
  },
};

export default function SiteLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
