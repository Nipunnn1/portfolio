import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const serif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Nipun Kamineni | Builder, Problem-Solver, Product Thinker",
  description:
    "Case studies from Nipun Kamineni, a CSE (AI & Robotics) student at VIT Chennai. Software, AI, automation and robotics projects written up for engineering, product management, business analysis and product owner roles.",
  openGraph: {
    title: "Nipun Kamineni | Portfolio",
    description: "AI, automation and robotics projects, each written up as a case study.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f0e8" },
    { media: "(prefers-color-scheme: dark)", color: "#121110" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${serif.variable} antialiased`}
    >
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
