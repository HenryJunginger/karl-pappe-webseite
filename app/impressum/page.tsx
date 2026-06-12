import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Impressum",
  description: "Impressum der Bauunternehmung Karl Pappe GmbH, Dischingen-Dunstelkingen.",
  robots: { index: false },
};

export default function ImpressumPage() {
  return (
    <section className="py-20 md:py-32">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1
          className="font-heading text-5xl font-black uppercase mb-12 pb-4 border-b border-border"
          style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
        >
          Impressum
        </h1>

        <div className="space-y-10 text-sm leading-relaxed text-foreground">

          {/* Angaben gemäß § 5 TMG */}
          <div>
            <h2 className="font-heading text-2xl font-black uppercase mb-4 text-foreground"
                style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}>
              Angaben gemäß § 5 TMG
            </h2>
            <p>
              <strong>Bauunternehmung Karl Pappe GmbH</strong>
              <br />
              Dunstelkinger Hauptstraße 1<br />
              89561 Dischingen-Dunstelkingen
            </p>
          </div>

          {/* Kontakt */}
          <div>
            <h2 className="font-heading text-2xl font-black uppercase mb-4"
                style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}>
              Kontakt
            </h2>
            <p>
              Telefon:{" "}
              <a href="tel:+497327922680" className="text-primary hover:underline">
                07327 / 922680
              </a>
              <br />
              Telefax: 07327 / 9226820
              <br />
              E-Mail:{" "}
              <a href="mailto:info@pappe-bau.de" className="text-primary hover:underline">
                info@pappe-bau.de
              </a>
            </p>
          </div>

          {/* Vertreten durch */}
          <div>
            <h2 className="font-heading text-2xl font-black uppercase mb-4"
                style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}>
              Vertreten durch
            </h2>
            <p>Geschäftsführer: Karl Pappe</p>
          </div>

          {/* Handelsregister */}
          <div>
            <h2 className="font-heading text-2xl font-black uppercase mb-4"
                style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}>
              Handelsregister
            </h2>
            <p className="text-muted-foreground italic">
              {/* TODO: Handelsregisternummer und Amtsgericht eintragen */}
              Registergericht: [Amtsgericht – bitte ergänzen]
              <br />
              Registernummer: [HRB XXXXX – bitte ergänzen]
            </p>
          </div>

          {/* Verantwortlich für den Inhalt */}
          <div>
            <h2 className="font-heading text-2xl font-black uppercase mb-4"
                style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}>
              Verantwortlich für den Inhalt nach § 55 Abs. 2 MStV
            </h2>
            <p>
              Karl Pappe
              <br />
              Dunstelkinger Hauptstraße 1<br />
              89561 Dischingen-Dunstelkingen
            </p>
          </div>

          {/* Haftung für Inhalte */}
          <div>
            <h2 className="font-heading text-2xl font-black uppercase mb-4"
                style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}>
              Haftung für Inhalte
            </h2>
            <p className="text-muted-foreground">
              Als Diensteanbieter sind wir gemäß § 7 Abs. 1 TMG für eigene Inhalte auf diesen
              Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir
              als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde
              Informationen zu überwachen oder nach Umständen zu forschen, die auf eine
              rechtswidrige Tätigkeit hinweisen.
            </p>
            <p className="text-muted-foreground mt-3">
              Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach
              den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist
              jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich.
              Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte
              umgehend entfernen.
            </p>
          </div>

          {/* Haftung für Links */}
          <div>
            <h2 className="font-heading text-2xl font-black uppercase mb-4"
                style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}>
              Haftung für Links
            </h2>
            <p className="text-muted-foreground">
              Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir
              keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine
              Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige
              Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum
              Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige
              Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar.
            </p>
            <p className="text-muted-foreground mt-3">
              Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete
              Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von
              Rechtsverletzungen werden wir derartige Links umgehend entfernen.
            </p>
          </div>

          {/* Urheberrecht */}
          <div>
            <h2 className="font-heading text-2xl font-black uppercase mb-4"
                style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}>
              Urheberrecht
            </h2>
            <p className="text-muted-foreground">
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten
              unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung,
              Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes
              bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
              Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen
              Gebrauch gestattet.
            </p>
            <p className="text-muted-foreground mt-3">
              Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden
              die Urheberrechte Dritter beachtet. Insbesondere werden Inhalte Dritter als solche
              gekennzeichnet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam
              werden, bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von
              Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.
            </p>
          </div>

          {/* Bildnachweise */}
          <div>
            <h2 className="font-heading text-2xl font-black uppercase mb-4"
                style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}>
              Bildnachweise
            </h2>
            <p className="text-muted-foreground">
              Alle auf dieser Website verwendeten Fotos (außer dem Firmenlogo) stammen von{" "}
              <a
                href="https://unsplash.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Unsplash
              </a>{" "}
              und werden unter der Unsplash License verwendet.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
