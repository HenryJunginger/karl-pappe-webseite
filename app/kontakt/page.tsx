import { Metadata } from "next";
import { Phone, Printer, Mail, MapPin } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import GoogleMap from "@/components/GoogleMap";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Nehmen Sie Kontakt mit Bauunternehmung Karl Pappe in Dischingen-Dunstelkingen auf. Telefon: 07327 / 922680 · E-Mail: info@pappe-bau.de",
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

export default function KontaktPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <SectionHeading
              eyebrow="KONTAKT"
              heading="Kontakt aufnehmen"
              subtext="Wir sind gerne für Sie da — rufen Sie an oder schreiben Sie uns."
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact info */}
            <div>
              <address className="not-italic space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-primary mt-1 shrink-0" />
                  <div>
                    <p className="font-bold text-foreground">Bauunternehmung Karl Pappe</p>
                    <p className="text-muted-foreground">Dunstelkinger Hauptstraße 1</p>
                    <p className="text-muted-foreground">89561 Dischingen-Dunstelkingen</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="w-5 h-5 text-primary shrink-0" />
                  <a
                    href="tel:+497327922680"
                    className="text-foreground hover:text-primary transition-colors font-medium"
                  >
                    07327 / 922680
                  </a>
                </div>
                <div className="flex items-center gap-4">
                  <Printer className="w-5 h-5 text-primary shrink-0" />
                  <span className="text-muted-foreground">07327 / 9226820 (Fax)</span>
                </div>
                <div className="flex items-center gap-4">
                  <Mail className="w-5 h-5 text-primary shrink-0" />
                  <a
                    href="mailto:info@pappe-bau.de"
                    className="text-foreground hover:text-primary transition-colors font-medium"
                  >
                    info@pappe-bau.de
                  </a>
                </div>
              </address>

              <p className="mt-8 text-sm text-muted-foreground border-l-2 border-primary pl-4 py-1">
                Wir sind tätig in der Region Härtsfeld, Dischingen, Heidenheim und Umgebung.
              </p>

              <div className="mt-8">
                <a
                  href="tel:+497327922680"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white font-bold uppercase tracking-wide text-sm hover:bg-[#B8430A] transition-colors duration-200"
                >
                  <Phone className="w-4 h-4" />
                  Jetzt anrufen
                </a>
              </div>
            </div>

            {/* Google Maps */}
            <div className="space-y-4">
              <GoogleMap />
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=Dunstelkinger+Hauptstra%C3%9Fe+1,+89561+Dischingen"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-primary font-semibold hover:underline"
              >
                Route planen →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact form */}
      <section className="bg-[#F5F5F3] py-20 md:py-32">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="ANFRAGE"
            heading="Oder schreiben Sie uns direkt"
            subtext="Beschreiben Sie Ihr Bauvorhaben — wir melden uns zeitnah."
          />
          <div className="mt-10">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
