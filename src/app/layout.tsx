import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DentalGi | Consultorio de Especialidades Dentales en Coacalco y Tultitlán",
  description:
    "DentalGi: consultorio de especialidades dentales en Coacalco y Tultitlán, Edo. Méx. Limpieza con ultrasonido, blanqueamiento, ortodoncia y odontología general. Agenda tu cita por WhatsApp.",
  applicationName: "DentalGi",
  keywords: [
    "DentalGi",
    "dentista en Coacalco",
    "dentista en Tultitlán",
    "consultorio dental",
    "limpieza dental",
    "blanqueamiento dental",
    "ortodoncia",
    "brackets",
    "Estado de México",
  ],
  category: "health",
  openGraph: {
    title: "DentalGi | Consultorio de Especialidades Dentales",
    description:
      "Especialidades dentales en Coacalco y Tultitlán. Promociones vigentes, 3 sucursales y atención por WhatsApp.",
    locale: "es_MX",
    type: "website",
    siteName: "DentalGi",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-MX" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${outfit.variable} ${plusJakartaSans.variable} antialiased`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
