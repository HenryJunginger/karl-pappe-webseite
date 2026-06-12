import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface LeistungCardProps {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
}

export default function LeistungCard({
  title,
  description,
  image,
  imageAlt,
  href,
}: LeistungCardProps) {
  return (
    <div className="group flex flex-col bg-white overflow-hidden border border-border hover:shadow-xl transition-shadow duration-300">
      <div className="relative h-56 overflow-hidden">
        <Image
          src={image}
          alt={imageAlt}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="flex flex-col flex-1 p-6 relative">
        <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
        <h3 className="font-heading text-2xl font-black uppercase text-foreground mb-3">
          {title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed flex-1">
          {description}
        </p>
        <Link
          href={href}
          className="inline-flex items-center gap-2 mt-4 text-primary font-semibold text-sm uppercase tracking-wide hover:gap-3 transition-all duration-200"
        >
          Mehr erfahren <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
