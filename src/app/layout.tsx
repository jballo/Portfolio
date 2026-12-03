import type { Metadata, Viewport } from "next";
import { Caveat, DM_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";
import RetroShell from "@/components/retro/RetroShell";
import { Analytics } from "@vercel/analytics/next";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  preload: false,
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Jonathan Ballona's Portfolio",
  description:
    "Explore the projects, skills, and experience of Jonathan Ballona Sanchez, an engineer building LLM agents.",
  icons:
    "https://xrqb2mg56u.ufs.sh/f/DbWOBxCL0tnld6MB7bxmRPWeyrM9u3jw0TFsbGNUVd6JS4Al",
};

export const viewport: Viewport = {
  themeColor: "#0b1026",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${dmSans.variable} ${instrumentSerif.variable} ${caveat.variable} font-sans antialiased`}
      >
        <RetroShell>{children}</RetroShell>
        <Analytics />
      </body>
    </html>
  );
}
