import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz", "SOFT", "WONK"],
});

export const metadata: Metadata = {
  title: "Avliya Landscape Studio — Gardens with a Sense of Future",
  description:
    "Avliya Landscape Studio designs and builds exterior and interior landscapes — a fusion of functionality, aesthetics, and sustainability. Based in Sarajevo, Bosnia & Herzegovina.",
  keywords: [
    "Avliya Landscape",
    "landscape architecture",
    "horticulture",
    "garden design",
    "exterior landscape",
    "interior landscape",
    "Sarajevo",
    "Bosnia",
    "perennials",
    "ornamental grasses",
  ],
  authors: [{ name: "Avliya Landscape Studio" }],
  openGraph: {
    title: "Avliya Landscape Studio — Gardens with a Sense of Future",
    description:
      "Exterior and interior landscape design from Sarajevo. Functional, aesthetic, and sustainable green spaces.",
    siteName: "Avliya Landscape Studio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Avliya Landscape Studio",
    description: "Gardens with a sense of future. Landscape architecture from Sarajevo.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${fraunces.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
