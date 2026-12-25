import type { Metadata, Viewport } from "next";
import { Playfair_Display, Nunito } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const nunito = Nunito({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Creo.Nails — Escuela de Manicura y Pedicura Profesional",
    template: "%s | Creo.Nails",
  },
  description: "Formación personalizada en manicura y pedicura. Cursos individuales con práctica en modelos reales. Soporte post-curso y certificación.",
  keywords: ["manicura", "pedicura", "curso", "formación", "uñas", "nail art", "españa"],
  authors: [{ name: "Creo.Nails" }],
  icons: {
    icon: "/images/100.jpg",
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "Creo.Nails",
    title: "Creo.Nails — Escuela de Manicura y Pedicura Profesional",
    description: "Formación personalizada en manicura y pedicura. Cursos individuales con práctica en modelos reales.",
  },
};

export const viewport: Viewport = {
  themeColor: "#D4A843",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${playfair.variable} ${nunito.variable} h-full antialiased`}>
      <body className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}