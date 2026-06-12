interface SectionHeadingProps {
  eyebrow?: string;
  heading: string;
  subtext?: string;
  light?: boolean;
  centered?: boolean;
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  heading,
  subtext,
  light = false,
  centered = false,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`${centered ? "text-center" : ""} ${className}`}>
      {eyebrow && (
        <p
          className={`text-xs md:text-sm font-semibold uppercase tracking-widest mb-3 ${
            light ? "text-primary" : "text-primary"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-heading text-4xl md:text-5xl font-black uppercase leading-tight ${
          light ? "text-white" : "text-foreground"
        }`}
      >
        {heading}
      </h2>
      {subtext && (
        <p
          className={`mt-4 text-base md:text-lg leading-relaxed max-w-2xl ${
            centered ? "mx-auto" : ""
          } ${light ? "text-white/70" : "text-muted-foreground"}`}
        >
          {subtext}
        </p>
      )}
    </div>
  );
}
