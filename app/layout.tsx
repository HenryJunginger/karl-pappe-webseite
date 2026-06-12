import type { Metadata } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Toaster } from "@/components/ui/sonner";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["700", "900"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default:
      "Bauunternehmung Karl Pappe – Hochbau, Tiefbau & Komplettbau | Dischingen · Härtsfeld",
    template: "%s | Bauunternehmung Karl Pappe",
  },
  description:
    "Bauunternehmung Karl Pappe aus Dischingen-Dunstelkingen – Ihr zuverlässiger Partner für Hochbau, Tiefbau und Komplettbau in der Region Härtsfeld, Heidenheim und Umgebung.",
  keywords: [
    "Bauunternehmen",
    "Hochbau",
    "Tiefbau",
    "Komplettbau",
    "Dischingen",
    "Härtsfeld",
    "Heidenheim",
    "Bagger",
    "Erdarbeiten",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={`${barlowCondensed.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
        <Toaster position="bottom-right" />
      </body>
    </html>
  );
}
