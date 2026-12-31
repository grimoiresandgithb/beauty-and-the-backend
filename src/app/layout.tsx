import type { Metadata } from "next";
import "./globals.css";

import { Caprasimo, Nunito, VT323, Lobster_Two, } from "next/font/google";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";


  /* ===============================
    Brand Typography
  ================================*/

const caprasimo = Caprasimo({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-caprasimo",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

const vt323 = VT323({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-vt323",
  display: "swap",
})

const lobsterTwo = Lobster_Two({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-lobster-two",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Beauty & The Backend | Alyssa DaCosta",
    template: "%s | Beauty & The Backend",
  },
  description:
    "Full-stack developer and creative technologist based in Calgary, Alberta. Building thoughtful, functional web applications with a little personality.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-CA"
      className={`${caprasimo.variable} ${nunito.variable} ${vt323.variable} ${lobsterTwo.variable}`}
    >
      <body className="min-h-screen bg-vanilla-cream text-india-ink font-body">

        <Navigation />

        {children}

        <Footer />
        
      </body>
    </html>
  );
}