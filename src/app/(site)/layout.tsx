import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Popups from "@/components/Popups";
import { site } from "@/content/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AccountingService",
  name: site.name,
  url: site.url,
  telephone: site.phone,
  email: site.email,
  address: { "@type": "PostalAddress", streetAddress: "Anamnagar", addressLocality: "Kathmandu", addressCountry: "NP" },
};

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <Popups />
    </>
  );
}
