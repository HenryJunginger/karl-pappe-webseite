"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Phone, Mail, Menu, X } from "lucide-react";

const navLinks = [
  { href: "/leistungen", label: "Leistungen" },
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/referenzen", label: "Referenzen" },
  { href: "/kontakt", label: "Kontakt" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Top info bar */}
      <div className="bg-[#1A1A1A] text-white text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1 sm:gap-0">
          <a
            href="tel:+497327922680"
            className="flex items-center gap-2 hover:text-primary transition-colors"
            aria-label="Anrufen: 07327 / 922680"
          >
            <Phone className="w-3 h-3" />
            <span>07327 / 922680</span>
          </a>
          <a
            href="mailto:info@pappe-bau.de"
            className="flex items-center gap-2 hover:text-primary transition-colors"
            aria-label="E-Mail: info@pappe-bau.de"
          >
            <Mail className="w-3 h-3" />
            <span>info@pappe-bau.de</span>
          </a>
        </div>
      </div>

      {/* Main nav */}
      <header
        className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${
          scrolled ? "shadow-md" : ""
        }`}
      >
        <nav
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-20"
          aria-label="Hauptnavigation"
        >
          {/* Logo */}
          <Link href="/" aria-label="Zur Startseite – Bauunternehmung Karl Pappe">
            <div className="relative h-10 md:h-12 w-32 md:w-40">
              <Image
                src="/Logo.jpg"
                alt="Bauunternehmung Karl Pappe Logo"
                fill
                className="object-contain object-left"
              />
            </div>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-semibold uppercase tracking-wide transition-colors duration-200 ${
                  pathname === link.href
                    ? "text-primary"
                    : "text-foreground hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/kontakt"
              className="ml-4 inline-flex items-center px-6 py-2.5 bg-primary text-white text-sm font-bold uppercase tracking-wide hover:bg-[#B8430A] transition-colors duration-200"
            >
              Anfrage stellen
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Menü schließen" : "Menü öffnen"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>
      </header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="fixed inset-0 z-40 bg-[#1A1A1A] flex flex-col pt-32 px-8"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 + 0.1 }}
                >
                  <Link
                    href={link.href}
                    className={`font-heading text-4xl font-black uppercase transition-colors ${
                      pathname === link.href
                        ? "text-primary"
                        : "text-white hover:text-primary"
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.06 + 0.1 }}
              >
                <Link
                  href="/kontakt"
                  className="inline-flex items-center px-8 py-4 bg-primary text-white font-bold uppercase tracking-wide text-sm hover:bg-[#B8430A] transition-colors mt-4"
                >
                  Anfrage stellen
                </Link>
              </motion.div>
            </nav>
            <div className="mt-auto pb-12 flex flex-col gap-3 text-white/60 text-sm">
              <a href="tel:+497327922680" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone className="w-4 h-4" /> 07327 / 922680
              </a>
              <a href="mailto:info@pappe-bau.de" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Mail className="w-4 h-4" /> info@pappe-bau.de
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
