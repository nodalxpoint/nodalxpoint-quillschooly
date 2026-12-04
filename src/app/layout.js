import "./globals.css";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WaFloat from "@/components/layout/WaFloat";
import ScrollFx from "@/components/home/ScrollFx";
import { SITE, PLANS, MODULES, ABOUT } from "@/data/site";

const display = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "QuillSchool | School ERP & Management Software for Indian Schools", template: "%s | QuillSchool" },
  description: "QuillSchool school ERP for Indian schools: students, UDISE+, attendance, exams, fees, notices and WhatsApp alerts on one platform. From ₹6 per student.",
  keywords: ["school ERP", "school management software", "school management system India", "fee management software", "attendance software", "exam management", "UDISE+", "WhatsApp absence alert", "QuillSchool"],
  applicationName: "QuillSchool",
  authors: [{ name: SITE.company, url: SITE.companyUrl }],
  creator: SITE.company,
  publisher: SITE.company,
  category: "education",
  alternates: { canonical: "/" },
  openGraph: { title: "QuillSchool | School ERP & Management Software for Indian Schools", description: SITE.tagline + " " + SITE.description, url: "/", siteName: "QuillSchool", type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image", title: "QuillSchool | School ERP & Management Software for Indian Schools", description: SITE.tagline + " " + SITE.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

export const viewport = { themeColor: "#1D4ED8" };

// One linked graph: NodalXpoint (company) -> QuillSchool website + software product.
const ORG = SITE.companyUrl + "/#organization";
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG,
      name: SITE.company,
      alternateName: SITE.companyShort,
      url: SITE.companyUrl,
      email: SITE.email,
      telephone: SITE.phone,
      address: { "@type": "PostalAddress", addressCountry: "IN" },
      contactPoint: { "@type": "ContactPoint", contactType: "sales", telephone: SITE.phone, email: SITE.email, areaServed: "IN", availableLanguage: "English" },
      brand: { "@type": "Brand", name: SITE.name, url: SITE.url },
    },
    {
      "@type": "WebSite",
      "@id": SITE.url + "/#website",
      name: SITE.name,
      url: SITE.url,
      description: SITE.description,
      inLanguage: "en-IN",
      publisher: { "@id": ORG },
    },
    {
      "@type": "SoftwareApplication",
      "@id": SITE.url + "/#software",
      name: SITE.name,
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "School management software (school ERP)",
      operatingSystem: "Web browser",
      url: SITE.url,
      description: ABOUT.summary,
      featureList: MODULES.map((m) => m.name + ": " + m.d),
      audience: { "@type": "Audience", audienceType: "Schools in India", geographicArea: { "@type": "Country", name: "India" } },
      offers: PLANS.map((p) => ({ "@type": "Offer", name: p.name, price: p.price, priceCurrency: "INR", description: "Per active student per month, excluding 18% GST", seller: { "@id": ORG } })),
      publisher: { "@id": ORG },
      creator: { "@id": ORG },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={display.variable + " " + body.variable} suppressHydrationWarning>
      {/* Browser extensions (e.g. ColorZilla adds cz-shortcut-listen) edit <body> before React loads. See CLAUDE.md "Known issues". */}
      <body suppressHydrationWarning>
        <a href="#main" className="skip">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <WaFloat />
        <ScrollFx />
      </body>
    </html>
  );
}
