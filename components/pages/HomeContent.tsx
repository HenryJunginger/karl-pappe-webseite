"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Hammer, MapPin, Clock, Handshake } from "lucide-react";
import Hero from "@/components/Hero";
import StatCounter from "@/components/StatCounter";
import SectionHeading from "@/components/SectionHeading";
import LeistungCard from "@/components/LeistungCard";
import { leistungen } from "@/lib/leistungen";

const BASE = "?w=1400&q=85&auto=format&fit=crop";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const stats = [
  { value: "Seit", label: "Jahrzehnten", sublabel: "Erfahrung & Verlässlichkeit" },
  { value: "Hochbau", label: "Neubau & Sanierung", sublabel: "Wohn- und Gewerbebau" },
  { value: "Tiefbau", label: "Erd- & Baggerarbeiten", sublabel: "Moderne Maschinenflotte" },
  { value: "Regional", label: "Härtsfeld & Umgebung", sublabel: "Ihr lokaler Ansprechpartner" },
];

const values = [
  {
    Icon: Hammer,
    title: "Handwerksqualität",
    text: "Sorgfältige Ausführung mit bewährten Methoden und modernen Maschinen.",
  },
  {
    Icon: MapPin,
    title: "Regional verwurzelt",
    text: "Wir kennen die Region Härtsfeld seit Jahren — kurze Wege, persönlicher Kontakt.",
  },
  {
    Icon: Clock,
    title: "Termintreu",
    text: "Ihre Bauzeit ist uns wichtig. Wir liefern pünktlich und zuverlässig.",
  },
  {
    Icon: Handshake,
    title: "Persönliche Betreuung",
    text: "Direkter Ansprechpartner vom ersten Gespräch bis zur Schlüsselübergabe.",
  },
];

export default function HomeContent() {
  return (
    <>
      {/* Hero */}
      <Hero
        imageSrc="/deutscheshaus.jpg"
        imageAlt="Deutsches Einfamilienhaus – Bauunternehmung Karl Pappe"
        eyebrow="BAUUNTERNEHMUNG · DISCHINGEN-DUNSTELKINGEN"
        heading="Wir bauen. Zuverlässig. Regional."
        subheading="Hochbau, Tiefbau und Komplettbau aus einer Hand — für die Region Härtsfeld, Dischingen und Heidenheim."
        ctas={[
          { label: "Unsere Leistungen", href: "/leistungen", variant: "primary" },
          { label: "Kontakt aufnehmen", href: "/kontakt", variant: "ghost" },
        ]}
        showScrollIndicator
      />

      {/* Stats row */}
      <section className="bg-[#1A1A1A]">
        <div className="max-w-7xl mx-auto">
          <StatCounter stats={stats} />
        </div>
      </section>

      {/* Services preview */}
      <section className="bg-[#F5F5F3] py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <SectionHeading
              eyebrow="LEISTUNGEN"
              heading="Was wir für Sie bauen"
              subtext="Von Fundament bis Dach — wir decken alle Bereiche des Bauens ab."
            />
          </motion.div>

          <motion.div
            className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {leistungen.map((l) => (
              <motion.div key={l.id} variants={fadeUp} transition={{ duration: 0.4 }}>
                <LeistungCard
                  title={l.title}
                  description={l.shortDescription}
                  image={l.image}
                  imageAlt={l.imageAlt}
                  href={`/leistungen#${l.id}`}
                />
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="mt-10 text-center"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <Link
              href="/leistungen"
              className="inline-flex items-center px-8 py-4 border-2 border-foreground text-foreground font-bold uppercase tracking-wide text-sm hover:bg-foreground hover:text-white transition-colors duration-200"
            >
              Alle Leistungen ansehen
            </Link>
          </motion.div>
        </div>
      </section>

      {/* About teaser */}
      <section className="bg-[#1A1A1A] py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src="/hochbau.jpg"
                  alt="Hochbau – Bauunternehmung Karl Pappe"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-4 border-primary hidden lg:block" />
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <SectionHeading
                eyebrow="ÜBER UNS"
                heading="Familienunternehmen aus dem Härtsfeld"
                subtext="Bauunternehmung Karl Pappe steht seit Jahren für solides Handwerk und zuverlässige Bauausführung in der Region Dischingen, Härtsfeld und Heidenheim. Als regionaler Betrieb kennen wir die Gegebenheiten vor Ort und stehen für persönliche Betreuung und höchste Qualität."
                light
              />
              <div className="mt-8 flex flex-wrap gap-3">
                {["🏗️ Hochbau", "⛏️ Tiefbau", "📍 Regional"].map((badge) => (
                  <span
                    key={badge}
                    className="px-4 py-2 bg-white/10 text-white text-sm font-semibold"
                  >
                    {badge}
                  </span>
                ))}
              </div>
              <div className="mt-8">
                <Link
                  href="/ueber-uns"
                  className="inline-flex items-center px-8 py-4 bg-primary text-white font-bold uppercase tracking-wide text-sm hover:bg-[#B8430A] transition-colors duration-200"
                >
                  Mehr über uns
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <SectionHeading
              eyebrow="UNSERE STÄRKEN"
              heading="Warum Karl Pappe Bau"
              centered
            />
          </motion.div>

          <motion.div
            className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {values.map((v) => (
              <motion.div
                key={v.title}
                variants={fadeUp}
                transition={{ duration: 0.4 }}
                className="p-6 border border-border hover:border-primary hover:shadow-sm transition-all duration-300"
              >
                <v.Icon className="w-8 h-8 text-primary mb-4" strokeWidth={1.5} />
                <h3 className="font-heading text-xl font-black uppercase mb-2">
                  {v.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Region section */}
      <section className="relative py-32 md:py-48">
        <Image
          src={`https://images.unsplash.com/photo-1500534314209-a25ddb2bd429${BASE}`}
          alt="Luftaufnahme der Härtsfeld-Landschaft – Region Dischingen"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/60" />
        <motion.div
          className="relative z-10 max-w-4xl mx-auto px-4 text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <SectionHeading
            heading="Ihr Baupartner in der Region"
            subtext="Dischingen · Härtsfeld · Heidenheim · Nattheim · Giengen und Umgebung"
            light
            centered
          />
          <div className="mt-8">
            <Link
              href="/kontakt"
              className="inline-flex items-center px-8 py-4 bg-primary text-white font-bold uppercase tracking-wide text-sm hover:bg-[#B8430A] transition-colors duration-200"
            >
              Jetzt Anfrage stellen
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Final CTA */}
      <section className="bg-primary py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-heading text-4xl md:text-5xl font-black uppercase text-white">
              Bereit für Ihr Bauprojekt?
            </h2>
            <p className="mt-4 text-white/80 text-base md:text-lg max-w-xl mx-auto">
              Rufen Sie uns an oder schreiben Sie uns — wir beraten Sie gerne und
              erstellen Ihnen ein unverbindliches Angebot.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/kontakt"
                className="inline-flex items-center justify-center px-8 py-4 bg-[#1A1A1A] text-white font-bold uppercase tracking-wide text-sm hover:bg-black transition-colors duration-200"
              >
                Anfrage senden
              </Link>
              <a
                href="tel:+497327922680"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-bold uppercase tracking-wide text-sm hover:bg-white hover:text-primary transition-colors duration-200"
              >
                07327 / 922680 anrufen
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
