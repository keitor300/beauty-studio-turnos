import type { Metadata } from "next";
import { Geist, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "[NOMBRE DEL ESTUDIO] | Turnos online de estetica",
    template: "%s | [NOMBRE DEL ESTUDIO]",
  },
  description:
    "Centro de belleza premium con turnos online para depilacion laser, cejas y unas.",
  openGraph: {
    title: "[NOMBRE DEL ESTUDIO] | Turnos online",
    description:
      "Reservas simples para depilacion laser, cejas, manicura y unas.",
    type: "website",
    locale: "es_AR",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-AR" className={`${geistSans.variable} ${playfair.variable} h-full antialiased`}>
      <body className="min-h-full">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
