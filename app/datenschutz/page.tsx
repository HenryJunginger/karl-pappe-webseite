import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description: "Datenschutzerklärung der Bauunternehmung Karl Pappe GmbH gemäß DSGVO.",
  robots: { index: false },
};

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2
        className="font-heading text-2xl font-black uppercase mb-4 text-foreground"
        style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
      >
        {title}
      </h2>
      <div className="space-y-3 text-muted-foreground">{children}</div>
    </div>
  );
}

export default function DatenschutzPage() {
  return (
    <section className="py-20 md:py-32">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1
          className="font-heading text-5xl font-black uppercase mb-2"
          style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
        >
          Datenschutzerklärung
        </h1>
        <p className="text-sm text-muted-foreground mb-12 pb-4 border-b border-border">
          Stand: Juni 2026 — gemäß DSGVO, TTDSG und TMG
        </p>

        <div className="space-y-10 text-sm leading-relaxed">

          {/* 1. Verantwortlicher */}
          <Section title="1. Verantwortlicher">
            <p>
              Verantwortlich für die Datenverarbeitung auf dieser Website ist:
            </p>
            <p>
              <strong className="text-foreground">Bauunternehmung Karl Pappe GmbH</strong>
              <br />
              Dunstelkinger Hauptstraße 1<br />
              89561 Dischingen-Dunstelkingen
              <br />
              <br />
              Telefon:{" "}
              <a href="tel:+497327922680" className="text-primary hover:underline">
                07327 / 922680
              </a>
              <br />
              E-Mail:{" "}
              <a href="mailto:info@pappe-bau.de" className="text-primary hover:underline">
                info@pappe-bau.de
              </a>
            </p>
          </Section>

          {/* 2. Allgemeines */}
          <Section title="2. Allgemeines zur Datenverarbeitung">
            <p>
              Wir nehmen den Schutz Ihrer persönlichen Daten sehr ernst und behandeln Ihre
              personenbezogenen Daten vertraulich und entsprechend den gesetzlichen
              Datenschutzvorschriften sowie dieser Datenschutzerklärung.
            </p>
            <p>
              Die Nutzung unserer Website ist in der Regel ohne Angabe personenbezogener Daten
              möglich. Soweit auf unseren Seiten personenbezogene Daten (beispielsweise Name,
              Anschrift oder E-Mail-Adressen) erhoben werden, erfolgt dies, soweit möglich, stets
              auf freiwilliger Basis. Diese Daten werden ohne Ihre ausdrückliche Zustimmung nicht
              an Dritte weitergegeben.
            </p>
          </Section>

          {/* 3. Hosting */}
          <Section title="3. Hosting (Vercel)">
            <p>
              Diese Website wird gehostet von{" "}
              <strong className="text-foreground">Vercel Inc.</strong>, 340 Pine Street, Suite
              900, San Francisco, CA 94104, USA.
            </p>
            <p>
              Vercel verarbeitet bei jedem Seitenaufruf automatisch sogenannte Server-Logfiles,
              die Ihr Browser übermittelt. Diese Logfiles enthalten:
            </p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>IP-Adresse des anfragenden Rechners (anonymisiert)</li>
              <li>Datum und Uhrzeit der Anfrage</li>
              <li>Aufgerufene URL</li>
              <li>Browsertyp und -version</li>
              <li>Betriebssystem</li>
              <li>Referrer-URL</li>
            </ul>
            <p>
              Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO (berechtigtes
              Interesse an einem sicheren und fehlerfreien Betrieb der Website). Die Logfiles
              werden nach spätestens 30 Tagen gelöscht.
            </p>
            <p>
              Vercel hat sich dem EU-US Data Privacy Framework verpflichtet. Weitere
              Informationen finden Sie in der{" "}
              <a
                href="https://vercel.com/legal/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Datenschutzerklärung von Vercel
              </a>
              .
            </p>
          </Section>

          {/* 4. Kontaktformular */}
          <Section title="4. Kontaktformular">
            <p>
              Wenn Sie uns über das Kontaktformular eine Anfrage zukommen lassen, werden Ihre
              Angaben aus dem Formular inklusive der von Ihnen dort angegebenen Kontaktdaten
              zwecks Bearbeitung der Anfrage bei uns gespeichert. Diese Daten geben wir ohne
              Ihre Einwilligung nicht weiter.
            </p>
            <p>
              Folgende Daten werden erhoben:
            </p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Vor- und Nachname (Pflichtfeld)</li>
              <li>E-Mail-Adresse (Pflichtfeld)</li>
              <li>Firma (freiwillig)</li>
              <li>Telefonnummer (freiwillig)</li>
              <li>Betreff und Nachrichteninhalt (Pflichtfeld)</li>
            </ul>
            <p>
              Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO (Vertragsanbahnung) sowie Art. 6
              Abs. 1 lit. f DSGVO (berechtigtes Interesse an der Bearbeitung von Anfragen).
            </p>
            <p>
              Die übermittelten Daten werden gespeichert, bis Sie uns zur Löschung auffordern,
              Ihre Einwilligung zur Speicherung widerrufen oder der Zweck der Datenspeicherung
              entfällt. Zwingende gesetzliche Bestimmungen — insbesondere Aufbewahrungsfristen
              (§ 147 AO: 10 Jahre für Buchungsbelege; § 257 HGB: 6 Jahre für Geschäftsbriefe)
              — bleiben unberührt.
            </p>
          </Section>

          {/* 5. Google Maps */}
          <Section title="5. Google Maps">
            <p>
              Auf unserer Kontaktseite binden wir Google Maps (Anbieter: Google Ireland Limited,
              Gordon House, Barrow Street, Dublin 4, Irland) ein, um unseren Standort
              darzustellen.
            </p>
            <p>
              Beim Laden der Karte stellt Ihr Browser eine direkte Verbindung zu den Servern von
              Google her. Dabei wird Ihre IP-Adresse an Google übermittelt. Wenn Sie in Ihrem
              Google-Konto eingeloggt sind, kann Google Ihr Surfverhalten Ihrem Konto zuordnen.
            </p>
            <p>
              Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der
              Standortdarstellung). Weitere Informationen finden Sie in der{" "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Datenschutzerklärung von Google
              </a>
              .
            </p>
          </Section>

          {/* 6. Cookies */}
          <Section title="6. Cookies">
            <p>
              Diese Website setzt ausschließlich technisch notwendige Cookies ein, die für den
              Betrieb der Website erforderlich sind. Es werden keine Tracking-, Analyse- oder
              Marketing-Cookies gesetzt.
            </p>
            <p>
              Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO sowie § 25 Abs. 2 TTDSG (technische
              Notwendigkeit).
            </p>
          </Section>

          {/* 7. Ihre Rechte */}
          <Section title="7. Ihre Rechte als betroffene Person">
            <p>
              Sie haben gegenüber uns folgende Rechte hinsichtlich Ihrer personenbezogenen Daten:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li>
                <strong className="text-foreground">Recht auf Auskunft</strong> (Art. 15 DSGVO):
                Sie können Auskunft darüber verlangen, welche Daten wir über Sie speichern.
              </li>
              <li>
                <strong className="text-foreground">Recht auf Berichtigung</strong> (Art. 16 DSGVO):
                Sie können die Berichtigung unrichtiger oder Vervollständigung unvollständiger Daten verlangen.
              </li>
              <li>
                <strong className="text-foreground">Recht auf Löschung</strong> (Art. 17 DSGVO):
                Sie können die Löschung Ihrer Daten verlangen, sofern keine gesetzlichen
                Aufbewahrungspflichten entgegenstehen.
              </li>
              <li>
                <strong className="text-foreground">Recht auf Einschränkung</strong> (Art. 18 DSGVO):
                Sie können unter bestimmten Voraussetzungen die Einschränkung der Verarbeitung verlangen.
              </li>
              <li>
                <strong className="text-foreground">Recht auf Datenübertragbarkeit</strong> (Art. 20 DSGVO):
                Sie können Ihre Daten in einem strukturierten, gängigen Format herausverlangen.
              </li>
              <li>
                <strong className="text-foreground">Widerspruchsrecht</strong> (Art. 21 DSGVO):
                Sie können der Verarbeitung Ihrer Daten auf Basis von Art. 6 Abs. 1 lit. f DSGVO
                jederzeit widersprechen.
              </li>
              <li>
                <strong className="text-foreground">Recht auf Widerruf</strong> (Art. 7 Abs. 3 DSGVO):
                Erteilte Einwilligungen können Sie jederzeit mit Wirkung für die Zukunft widerrufen.
              </li>
            </ul>
            <p>
              Zur Ausübung Ihrer Rechte wenden Sie sich bitte an:{" "}
              <a href="mailto:info@pappe-bau.de" className="text-primary hover:underline">
                info@pappe-bau.de
              </a>
            </p>
          </Section>

          {/* 8. Beschwerderecht */}
          <Section title="8. Beschwerderecht bei der Aufsichtsbehörde">
            <p>
              Sie haben das Recht, sich bei einer Datenschutz-Aufsichtsbehörde über die
              Verarbeitung Ihrer personenbezogenen Daten durch uns zu beschweren. Die zuständige
              Aufsichtsbehörde für Baden-Württemberg ist:
            </p>
            <p>
              <strong className="text-foreground">Der Landesbeauftragte für den Datenschutz und die Informationsfreiheit Baden-Württemberg</strong>
              <br />
              Lautenschlagerstraße 20
              <br />
              70173 Stuttgart
              <br />
              <a
                href="https://www.baden-wuerttemberg.datenschutz.de"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                www.baden-wuerttemberg.datenschutz.de
              </a>
            </p>
          </Section>

          {/* 9. Aktualität */}
          <Section title="9. Aktualität und Änderung dieser Datenschutzerklärung">
            <p>
              Diese Datenschutzerklärung hat den Stand Juni 2026. Wir behalten uns vor, diese
              Datenschutzerklärung bei Bedarf anzupassen, um sie stets den aktuellen rechtlichen
              Anforderungen entsprechen zu lassen oder um Änderungen unserer Leistungen
              abzubilden.
            </p>
          </Section>

        </div>
      </div>
    </section>
  );
}
