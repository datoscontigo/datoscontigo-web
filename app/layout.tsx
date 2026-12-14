import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

// Tipografía de marca (paleta B): Montserrat en títulos, logotipo y cuerpo
const montserrat = Montserrat({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-display" });

export const viewport = { themeColor: "#094F52" };

export const metadata: Metadata = {
  metadataBase: new URL("https://datoscontigo.com"),
  title: { default: "DatosContigo | eSIM internacional para viajeros", template: "%s | DatosContigo" },
  description:
    "Compra tu eSIM internacional en minutos. Datos móviles en más de 100 destinos, sin roaming ni cambiar de chip. Contigo donde vayas.",
  openGraph: {
    title: "DatosContigo | eSIM internacional",
    description: "Datos móviles contigo donde vayas. Elige destino, plan e instala tu eSIM.",
    url: "https://datoscontigo.com",
    siteName: "DatosContigo",
    locale: "es_419",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={montserrat.variable}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
