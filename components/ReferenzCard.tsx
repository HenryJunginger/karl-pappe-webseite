import { Construction } from "lucide-react";

interface ReferenzCardProps {
  title?: string;
  location?: string;
  type?: "Hochbau" | "Tiefbau" | "Komplettbau";
  description?: string;
}

const typeColors: Record<string, string> = {
  Hochbau: "bg-primary text-white",
  Tiefbau: "bg-[#2C2C2C] text-white",
  Komplettbau: "bg-[#4A4A4A] text-white",
};

export default function ReferenzCard({
  title = "[Projektname – Platzhalter]",
  location = "[Ort – Platzhalter]",
  type = "Hochbau",
  description = "Projektbeschreibung folgt in Kürze.",
}: ReferenzCardProps) {
  return (
    <div className="flex flex-col bg-white border border-border overflow-hidden">
      {/* Placeholder image */}
      <div className="h-56 bg-muted flex items-center justify-center">
        <Construction className="w-16 h-16 text-border" />
      </div>
      <div className="p-6">
        <span
          className={`inline-block text-xs font-bold uppercase tracking-widest px-2 py-1 mb-3 ${typeColors[type]}`}
        >
          {type}
        </span>
        <h3 className="font-heading text-xl font-black uppercase text-foreground mb-1">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground mb-2">{location}</p>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}
