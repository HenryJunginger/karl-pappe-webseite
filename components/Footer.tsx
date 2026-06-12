import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

const leistungenLinks = [
  { href: "/leistungen#hochbau", label: "Hochbau" },
  { href: "/leistungen#tiefbau", label: "Tiefbau" },
  { href: "/leistungen#komplettbau", label: "Komplettbau" },
];

const unternehmenLinks = [
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/referenzen", label: "Referenzen" },
  { href: "/kontakt", label: "Kontakt" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1A1A1A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Logo + tagline */}
          <div className="lg:col-span-1">
            <Link href="/" aria-label="Zur Startseite">
              <div className="relative h-10 w-32 mb-4">
                <Image
                  src="/Logo.jpg"
                  alt="Bauunternehmung Karl Pappe Logo"
                  fill
                  className="object-contain object-left"
                />
              </div>
            </Link>
            <p className="text-white/50 text-sm mt-2 uppercase tracking-widest font-semibold">
              Hochbau · Tiefbau · Komplettbau
            </p>
            <p className="text-white/40 text-sm mt-3 leading-relaxed">
              Ihr zuverlässiger Baupartner in der Region Härtsfeld und Umgebung.
            </p>
          </div>

          {/* Leistungen */}
          <div>
            <h3 className="font-heading font-black uppercase tracking-widest text-sm text-white/50 mb-4">
              Leistungen
            </h3>
            <ul className="space-y-2">
              {leistungenLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/80 hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Unternehmen */}
          <div>
            <h3 className="font-heading font-black uppercase tracking-widest text-sm text-white/50 mb-4">
              Unternehmen
            </h3>
            <ul className="space-y-2">
              {unternehmenLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/80 hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontakt */}
          <div>
            <h3 className="font-heading font-black uppercase tracking-widest text-sm text-white/50 mb-4">
              Kontakt
            </h3>
            <address className="not-italic space-y-3 text-sm text-white/80">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span>
                  Bauunternehmung Karl Pappe
                  <br />
                  Dunstelkinger Hauptstraße 1<br />
                  89561 Dischingen-Dunstelkingen
                </span>
              </div>
              <a
                href="tel:+497327922680"
                className="flex items-center gap-2 hover:text-primary transition-colors"
                aria-label="Telefon"
              >
                <Phone className="w-4 h-4 text-primary shrink-0" />
                07327 / 922680
              </a>
              <a
                href="mailto:info@pappe-bau.de"
                className="flex items-center gap-2 hover:text-primary transition-colors"
                aria-label="E-Mail"
              >
                <Mail className="w-4 h-4 text-primary shrink-0" />
                info@pappe-bau.de
              </a>
            </address>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-white/40 text-xs">
          <span>
            © {currentYear} Bauunternehmung Karl Pappe · Dunstelkingen
          </span>
          <div className="flex gap-4">
            <Link href="/impressum" className="hover:text-primary transition-colors">
              Impressum
            </Link>
            <Link href="/datenschutz" className="hover:text-primary transition-colors">
              Datenschutz
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
