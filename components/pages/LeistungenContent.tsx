"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import { leistungen } from "@/lib/leistungen";

const BASE = "?w=1400&q=85&auto=format&fit=crop";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function LeistungenContent() {
  const [hochbau, tiefbau, komplettbau] = leistungen;

  return (
    <>
      <Hero
        imageSrc="/bauhaus.jpg"
        imageAlt="Hochbau – Leistungen Bauunternehmung Karl Pappe"
        heading="Unsere Leistungen"
        subheading="Hochbau, Tiefbau und Komplettbau — professionell und zuverlässig aus einer Hand."
        overlayOpacity="bg-black/60"
        minHeight="min-h-[60vh]"
      />

      {/* Hochbau */}
      <section id="hochbau" className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <SectionHeading
                eyebrow="HOCHBAU"
                heading={hochbau.title}
                subtext={hochbau.description}
              />
              <ul className="mt-8 space-y-3">
                {hochbau.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link
                  href="/kontakt"
                  className="inline-flex items-center px-8 py-4 bg-primary text-white font-bold uppercase tracking-wide text-sm hover:bg-[#B8430A] transition-colors duration-200"
                >
                  Angebot anfragen
                </Link>
              </div>
            </motion.div>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="relative aspect-[4/3] overflow-hidden"
            >
              <Image
                src={hochbau.image}
                alt={hochbau.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tiefbau */}
      <section id="tiefbau" className="py-20 md:py-32 bg-[#F5F5F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative aspect-[4/3] overflow-hidden order-last lg:order-first"
            >
              <Image
                src={tiefbau.image}
                alt={tiefbau.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </motion.div>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <SectionHeading
                eyebrow="TIEFBAU"
                heading={tiefbau.title}
                subtext={tiefbau.description}
              />
              <ul className="mt-8 space-y-3">
                {tiefbau.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link
                  href="/kontakt"
                  className="inline-flex items-center px-8 py-4 bg-primary text-white font-bold uppercase tracking-wide text-sm hover:bg-[#B8430A] transition-colors duration-200"
                >
                  Angebot anfragen
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Komplettbau */}
      <section id="komplettbau" className="relative py-32 md:py-40">
        <Image
          src={`https://images.unsplash.com/photo-1513467535987-fd81bc7d62f8${BASE}`}
          alt="Baumaterialien und Details – Komplettbau Bauunternehmung Karl Pappe"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#1A1A1A]/85" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <SectionHeading
              eyebrow="KOMPLETTBAU"
              heading="Alles aus einer Hand"
              subtext="Von der ersten Beratung bis zur schlüsselfertigen Übergabe — Bauunternehmung Karl Pappe koordiniert alle Gewerke und sorgt für einen reibungslosen Bauablauf."
              light
              centered
            />
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              {["Beratung", "Planung", "Ausführung"].map((badge) => (
                <span
                  key={badge}
                  className="px-6 py-3 border border-primary text-primary font-bold uppercase tracking-widest text-sm"
                >
                  {badge}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#1A1A1A] py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-heading text-3xl md:text-4xl font-black uppercase text-white">
              Unverbindliches Angebot anfordern
            </h2>
            <p className="mt-4 text-white/60 text-base max-w-xl mx-auto">
              Beschreiben Sie Ihr Bauvorhaben — wir melden uns zeitnah mit einem
              maßgeschneiderten Angebot.
            </p>
            <div className="mt-8">
              <Link
                href="/kontakt"
                className="inline-flex items-center px-8 py-4 bg-primary text-white font-bold uppercase tracking-wide text-sm hover:bg-[#B8430A] transition-colors duration-200"
              >
                Jetzt Anfrage stellen
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
