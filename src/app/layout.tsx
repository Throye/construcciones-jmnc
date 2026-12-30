import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import {QuoteProvider} from "@/components/QuoteProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Construcciones JMNC | Diseño · Oficio · Estructura",
    template: "%s | Construcciones JMNC",
  },
  description:
    "Construcción, remodelación, domótica, instalaciones eléctricas y gasfitería, muebles a medida y terminaciones en Chile. Planificación responsable considerando OGUC y exigencias SEC.",
};
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <QuoteProvider>{children}</QuoteProvider>
      </body>
    </html>
  );
}
