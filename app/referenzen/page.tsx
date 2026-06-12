import { Metadata } from "next";
import ReferenzenContent from "@/components/pages/ReferenzenContent";

export const metadata: Metadata = {
  title: "Referenzen",
  description:
    "Referenzprojekte der Bauunternehmung Karl Pappe – realisierte Hoch- und Tiefbauprojekte in der Region Dischingen, Härtsfeld und Heidenheim.",
};

export default function ReferenzenPage() {
  return <ReferenzenContent />;
}
