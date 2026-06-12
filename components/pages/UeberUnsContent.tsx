"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Shield, MapPin, Handshake } from "lucide-react";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";

const BASE = "?w=1400&q=85&auto=format&fit=crop";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const values = [
  {
    Icon: Shield,
    title: "Qualität",
    text: "Sorgfältige Ausführung auf höchstem handwerklichem Niveau — für Bauwerke, die Bestand haben.",
  },
  {
    Icon: MapPin,
    title: "Regionalität",
    text: "Verwurzelt in der Region Härtsfeld — wir kennen die örtlichen Gegebenheiten und bauen für unsere Nachbarn.",
  },
  {
    Icon: Handshake,
    title: "Verlässlichkeit",
    text: "Termintreue und ein persönlicher Ansprechpartner, der Sie durch den gesamten Bauprozess begleitet.",
  },
];

export default function UeberUnsContent() {
  return (
    <>
      <Hero
        imageSrc="/bau1.jpg"
        imageAlt="Bauunternehmung Karl Pappe – Über uns"
        heading="Über uns"
        subheading="Regionales Handwerk mit Leidenschaft — verwurzelt im Härtsfeld."
        overlayOpacity="bg-black/60"
        minHeight="min-h-[60vh]"
      />

      {/* Company story */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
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
                  src="/komplettbau.webp"
                  alt="Bauunternehmung Karl Pappe – Über uns"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 w-24 h-24 border-4 border-primary hidden lg:block" />
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="space-y-6"
            >
              <SectionHeading
                eyebrow="BAUUNTERNEHMUNG KARL PAPPE"
                heading="Regionales Handwerk mit Leidenschaft"
              />
              <div className="space-y-5 text-base leading-relaxed text-muted-foreground">
                <p>
                  Bauunternehmung Karl Pappe ist ein Familienunternehmen mit Sitz in
                  Dunstelkingen, Gemeinde Dischingen im Härtsfeld. Seit Jahren stehen
                  wir für solides Handwerk und zuverlässige Bauausführung — mit einem
                  Team, das seine Arbeit mit Leidenschaft und Sorgfalt ausführt.
                </p>
                <p>
                  Unser Leistungsspektrum umfasst Hoch- und Tiefbau in der gesamten
                  Region Härtsfeld, Heidenheim und Umgebung. Von der Planung über
                  Erdarbeiten und Baggereinsätze bis hin zum fertigen Gebäude — wir
                  begleiten Ihr Bauvorhaben mit Erfahrung und Kompetenz.
                </p>
                <p>
                  Was uns auszeichnet, ist der persönliche Kontakt zu unseren Kunden.
                  Wir kennen die Region, die Menschen und die örtlichen Gegebenheiten —
                  das macht uns zu einem verlässlichen Partner für Ihr nächstes Bauprojekt.
                  Unsere modernen Maschinen und erfahrenen Mitarbeiter sorgen für
                  termingerechte und qualitativ hochwertige Ausführung.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#1A1A1A] py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <SectionHeading
              eyebrow="UNSERE WERTE"
              heading="Was uns antreibt"
              light
              centered
            />
          </motion.div>

          <motion.div
            className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {values.map((v) => (
              <motion.div
                key={v.title}
                variants={fadeUp}
                transition={{ duration: 0.4 }}
                className="p-8 border border-white/10 text-center"
              >
                <v.Icon className="w-10 h-10 text-primary mx-auto mb-4" strokeWidth={1.5} />
                <h3 className="font-heading text-2xl font-black uppercase text-white mb-3">
                  {v.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">{v.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Region image */}
      <section className="relative py-32 md:py-48">
        <Image
          src="/komplettbau.webp"
          alt="Bauunternehmung Karl Pappe – Region Härtsfeld"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/60" />
        <motion.div
          className="relative z-10 max-w-3xl mx-auto px-4 text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-heading text-4xl md:text-6xl font-black uppercase text-white leading-tight">
            Aus der Region — für die Region
          </h2>
          <p className="mt-4 text-white/70 text-lg">
            Dischingen · Härtsfeld · Heidenheim · Nattheim · Giengen
          </p>
        </motion.div>
      </section>
    </>
  );
}
