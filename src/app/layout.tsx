import type { Metadata } from "next";
import { Cormorant_Garamond, IBM_Plex_Mono, Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

// Display grotesk para titulares grandes ("Tu estilo, nuestra pasión.")
const outfit = Outfit({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-outfit",
});

// Cuerpo — sans humanista, legible sobre superficies oscuras
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex",
});

// Serif elegante reservada al logotipo HAIRCUT y acentos editoriales
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-plex-mono",
});

export const metadata: Metadata = {
  title: "HAIRCUT · Barbershop",
  description:
    "Tu estilo, nuestra pasión. Reserva tu cita en segundos y gestiona toda la barbería —agenda, pagos y clientes— desde un solo lugar.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`dark ${outfit.variable} ${jakarta.variable} ${cormorant.variable} ${plexMono.variable}`}
    >
      <body className="antialiased">
        {children}
        <footer className="site-footer">
          <span>HAIRCUT Barbershop</span>
          <span>Sistema de barbería conectada · Partum Design</span>
        </footer>
      </body>
    </html>
  );
}
