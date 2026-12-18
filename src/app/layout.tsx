import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dr. Lorenzo Zachariades | Harmonização Facial em Salvador",
  description:
    "Harmonização facial com o Método Z em Salvador, BA. Full Face, Botox e Z-Lips com o Dr. Lorenzo Zachariades.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${inter.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
