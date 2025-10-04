import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Manrope, Geist_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const display = Manrope({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700", "800"],
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://coliser.app"),
  title: {
    default: "Coliser – Faites de votre bagage une opportunité",
    template: "%s · Coliser",
  },
  description:
    "Plateforme premium pour mettre en relation voyageurs vendeurs de kilos, acheteurs et entreprises d’import/export entre le Maroc et l’Afrique.",
  keywords: [
    "colis",
    "bagage",
    "vente de kilos",
    "voyageur",
    "import export",
    "Maroc",
    "Afrique",
  ],
  authors: [{ name: "Coliser" }],
  openGraph: {
    title: "Coliser",
    description:
      "Sécurisez vos échanges entre le Maroc et l’Afrique grâce à des voyageurs vérifiés et des transporteurs professionnels.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background text-foreground antialiased",
          sans.variable,
          display.variable,
          mono.variable,
        )}
      >
        {children}
      </body>
    </html>
  );
}
