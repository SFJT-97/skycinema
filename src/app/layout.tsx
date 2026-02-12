import type { Metadata } from "next";
import { Monoton, Limelight, Inter } from "next/font/google";
import "./globals.css";
import { StarfieldBackground } from "@/components/StarfieldBackground";
import { FirstVisitSplash } from "@/components/FirstVisitSplash";

const monoton = Monoton({
  variable: "--font-monoton",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const limelight = Limelight({
  variable: "--font-limelight",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sky Cinema | Cine al aire libre en San Juan",
  description:
    "Noches de magia y cine bajo el cielo de San Juan. Disfrutá de los mejores clásicos en familia y al aire libre.",
  openGraph: {
    title: "Sky Cinema | Cine al aire libre en San Juan",
    description:
      "Noches de magia y cine bajo el cielo de San Juan. Disfrutá de los mejores clásicos en familia y al aire libre.",
    locale: "es_AR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${monoton.variable} ${limelight.variable} ${inter.variable}`}
    >
      <body className="antialiased bg-[#020617] text-slate-100 font-sans">
        <StarfieldBackground />
        <FirstVisitSplash>{children}</FirstVisitSplash>
      </body>
    </html>
  );
}
