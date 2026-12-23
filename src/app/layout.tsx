import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="en-CA">
      <body>{children}</body>
    </html>
  );
}