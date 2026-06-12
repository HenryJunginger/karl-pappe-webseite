"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import ReferenzCard from "@/components/ReferenzCard";
import SectionHeading from "@/components/SectionHeading";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const placeholderProjects = [
  { type: "Hochbau" as const },
  { type: "Tiefbau" as const },
  { type: "Komplettbau" as const },
  { type: "Hochbau" as const },
];

export default function ReferenzenContent() {
  return (
    <>
      <section className="bg-[#1A1A1A] py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="REFERENZEN"
            heading="Unsere Projekte"
            subtext="Eine Auswahl unserer realisierten Projekte — von Hochbau bis Tiefbau."
            light
          />
        </div>
      </section>

      <section className="py-20 md:py-32 bg-[#F5F5F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {placeholderProjects.map((p, i) => (
              <motion.div key={i} variants={fadeUp} transition={{ duration: 0.4 }}>
                <ReferenzCard type={p.type} />
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="mt-16 text-center py-12 border border-dashed border-border bg-white"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-muted-foreground font-semibold">
              Weitere Referenzen folgen in Kürze.
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Aktuelle Projekte werden laufend ergänzt.
            </p>
          </motion.div>

          <motion.div
            className="mt-12 bg-[#1A1A1A] p-10 text-center"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="font-heading text-2xl md:text-3xl font-black uppercase text-white">
              Ihr Projekt könnte das nächste sein
            </h3>
            <p className="mt-3 text-white/60 text-sm max-w-md mx-auto">
              Nehmen Sie jetzt Kontakt auf und lassen Sie uns gemeinsam Ihr Bauvorhaben planen.
            </p>
            <div className="mt-6">
              <Link
                href="/kontakt"
                className="inline-flex items-center px-8 py-4 bg-primary text-white font-bold uppercase tracking-wide text-sm hover:bg-[#B8430A] transition-colors duration-200"
              >
                Anfrage stellen
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
