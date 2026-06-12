"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface StatItemProps {
  value: string;
  label: string;
  sublabel?: string;
}

function StatItem({ value, label, sublabel }: StatItemProps) {
  return (
    <div className="text-center px-4 py-8 border-b border-white/10 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0">
      <div className="font-heading text-4xl md:text-5xl font-black text-primary uppercase leading-none">
        {value}
      </div>
      <div className="mt-2 text-white font-semibold text-base uppercase tracking-wide">
        {label}
      </div>
      {sublabel && (
        <div className="mt-1 text-white/50 text-sm">{sublabel}</div>
      )}
    </div>
  );
}

interface StatCounterProps {
  stats: StatItemProps[];
}

export default function StatCounter({ stats }: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div
      ref={ref}
      className={`grid grid-cols-1 md:grid-cols-4 transition-opacity duration-700 ${
        isInView ? "opacity-100" : "opacity-0"
      }`}
    >
      {stats.map((stat, i) => (
        <StatItem key={i} {...stat} />
      ))}
    </div>
  );
}
