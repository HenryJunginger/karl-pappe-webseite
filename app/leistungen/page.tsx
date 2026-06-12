import { Metadata } from "next";
import LeistungenContent from "@/components/pages/LeistungenContent";

export const metadata: Metadata = {
  title: "Leistungen",
  description:
    "Hochbau, Tiefbau und Komplettbau – das Leistungsspektrum der Bauunternehmung Karl Pappe in Dischingen. Neubau, Erdarbeiten, Baggerarbeiten und mehr.",
};

export default function LeistungenPage() {
  return <LeistungenContent />;
}
