import { Metadata } from "next";
import HomeContent from "@/components/pages/HomeContent";

export const metadata: Metadata = {
  title:
    "Bauunternehmung Karl Pappe – Hochbau, Tiefbau & Komplettbau in Dischingen | Härtsfeld",
  description:
    "Bauunternehmung Karl Pappe aus Dischingen-Dunstelkingen – Ihr zuverlässiger Partner für Hochbau, Tiefbau und Komplettbau in der Region Härtsfeld, Heidenheim und Umgebung.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Bauunternehmung Karl Pappe",
  description:
    "Hochbau, Tiefbau und Komplettbau in der Region Härtsfeld, Dischingen und Heidenheim.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Dunstelkinger Hauptstraße 1",
    addressLocality: "Dischingen-Dunstelkingen",
    postalCode: "89561",
    addressCountry: "DE",
  },
  telephone: "+497327922680",
  faxNumber: "+497327922682",
  email: "info@pappe-bau.de",
  url: "https://www.pappe-bau.de",
  areaServed: ["Dischingen", "Härtsfeld", "Heidenheim", "Nattheim", "Giengen"],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeContent />
    </>
  );
}
