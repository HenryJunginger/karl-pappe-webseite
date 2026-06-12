export interface Leistung {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  image: string;
  imageAlt: string;
  items: string[];
  icon: string;
}

const BASE = "?w=1400&q=85&auto=format&fit=crop";

export const leistungen: Leistung[] = [
  {
    id: "hochbau",
    title: "Hochbau",
    description:
      "Neubau, Umbau und Sanierung von Wohn-, Gewerbe- und Industriegebäuden – professionell ausgeführt und termingerecht übergeben.",
    shortDescription:
      "Neubau, Umbau und Sanierung von Wohn- und Gewerbegebäuden.",
    image: "/bauhaus.jpg",
    imageAlt: "Hochbau – Bauunternehmung Karl Pappe",
    items: [
      "Neubau von Wohngebäuden",
      "Gewerbe- und Industriebauten",
      "Umbau und Sanierung",
      "Rohbauarbeiten",
      "Mauerwerksarbeiten",
      "Betonarbeiten",
    ],
    icon: "🏗️",
  },
  {
    id: "tiefbau",
    title: "Tiefbau",
    description:
      "Erd- und Baggerarbeiten, Kanalbau, Fundamentarbeiten und mehr – mit modernsten Maschinen und erfahrenem Personal.",
    shortDescription:
      "Erdarbeiten, Baggerarbeiten, Kanalbau und Fundamentarbeiten.",
    image: "/tiefbau.jpg",
    imageAlt: "Bagger bei Erdarbeiten – Tiefbau Bauunternehmung Karl Pappe",
    items: [
      "Erdarbeiten und Aushub",
      "Baggerarbeiten",
      "Kanalbau und Leitungsbau",
      "Fundamentarbeiten",
      "Pflasterarbeiten",
      "Geländegestaltung",
    ],
    icon: "⛏️",
  },
  {
    id: "komplettbau",
    title: "Komplettbau",
    description:
      "Alles aus einer Hand – von der ersten Beratung bis zur schlüsselfertigen Übergabe. Wir koordinieren alle Gewerke.",
    shortDescription:
      "Alles aus einer Hand – von der Planung bis zur schlüsselfertigen Übergabe.",
    image: "/komplettbau.webp",
    imageAlt: "Komplettbau – Bauunternehmung Karl Pappe",
    items: ["Beratung & Planung", "Koordination aller Gewerke", "Schlüsselfertige Übergabe"],
    icon: "📋",
  },
];
