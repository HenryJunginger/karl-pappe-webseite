import { Metadata } from "next";
import UeberUnsContent from "@/components/pages/UeberUnsContent";

export const metadata: Metadata = {
  title: "Über uns",
  description:
    "Bauunternehmung Karl Pappe – Familienunternehmen aus Dischingen-Dunstelkingen im Härtsfeld. Seit Jahren Ihr verlässlicher Partner für Hoch- und Tiefbau in der Region.",
};

export default function UeberUnsPage() {
  return <UeberUnsContent />;
}
