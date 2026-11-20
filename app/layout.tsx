import type { Metadata } from "next";
import { Kalnia_Glaze, Handjet, Special_Elite, Open_Sans } from "next/font/google";
import "./globals.css";

const kalnia = Kalnia_Glaze({
  variable: "--font-kalnia",
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
});

const handjet = Handjet({
  variable: "--font-handjet",
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
});

const selite = Special_Elite({
  variable: "--font-special-elite",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: "variable",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Anshula Singh",
  description: "There's something interesting here.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${kalnia.variable} ${handjet.variable} ${selite.variable} ${openSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
