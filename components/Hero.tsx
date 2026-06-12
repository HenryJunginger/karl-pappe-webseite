import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

interface HeroCTA {
  label: string;
  href: string;
  variant: "primary" | "ghost";
}

interface HeroProps {
  imageSrc: string;
  imageAlt: string;
  eyebrow?: string;
  heading: string;
  subheading?: string;
  ctas?: HeroCTA[];
  showScrollIndicator?: boolean;
  overlayOpacity?: string;
  minHeight?: string;
}

export default function Hero({
  imageSrc,
  imageAlt,
  eyebrow,
  heading,
  subheading,
  ctas = [],
  showScrollIndicator = false,
  overlayOpacity = "bg-black/55",
  minHeight = "min-h-screen",
}: HeroProps) {
  return (
    <section className={`relative ${minHeight} flex items-center`}>
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className={`absolute inset-0 ${overlayOpacity}`} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        {eyebrow && (
          <p className="text-primary text-xs md:text-sm font-semibold uppercase tracking-widest mb-4">
            {eyebrow}
          </p>
        )}
        <h1 className="font-heading text-5xl sm:text-7xl md:text-8xl font-black uppercase text-white leading-none tracking-tight max-w-4xl">
          {heading}
        </h1>
        {subheading && (
          <p className="mt-6 text-white/80 text-base md:text-xl leading-relaxed max-w-2xl">
            {subheading}
          </p>
        )}
        {ctas.length > 0 && (
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            {ctas.map((cta) => (
              <Link
                key={cta.href}
                href={cta.href}
                className={
                  cta.variant === "primary"
                    ? "inline-flex items-center justify-center px-8 py-4 bg-primary text-white font-bold uppercase tracking-wide text-sm hover:bg-[#B8430A] transition-colors duration-200"
                    : "inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-bold uppercase tracking-wide text-sm hover:bg-white hover:text-foreground transition-colors duration-200"
                }
              >
                {cta.label}
              </Link>
            ))}
          </div>
        )}
      </div>

      {showScrollIndicator && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
          <ChevronDown className="w-8 h-8 text-white/60" />
        </div>
      )}
    </section>
  );
}
