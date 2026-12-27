import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: "variable",
});

export const metadata: Metadata = {
  title: "Pranjal Singh — Full-Stack Developer & Design Engineer",
  description:
    "Portfolio of Pranjal Singh (@pranjal752) — Full-stack developer crafting modern web platforms, real-time systems, geospatial dashboards, and tactile user interfaces.",
  keywords: [
    "Pranjal Singh",
    "pranjal752",
    "Full-Stack Developer",
    "Next.js",
    "TypeScript",
    "React",
    "Portfolio",
    "VAYU",
    "Nebula",
  ],
  authors: [{ name: "Pranjal Singh", url: "https://github.com/pranjal752" }],
  openGraph: {
    title: "Pranjal Singh — Full-Stack Developer",
    description:
      "Full-stack developer crafting sleek, scalable, and visually expressive web products.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="font-sans antialiased min-h-screen bg-[var(--bg)] text-[var(--ink)] selection:bg-red-500/25">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
