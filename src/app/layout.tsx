import type { Metadata } from "next";
import { Righteous, Inter } from "next/font/google";
import "./globals.css";
import { SmoothCursor } from "@/components/ui/smooth-cursor";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const righteous = Righteous({
  variable: "--font-righteous",
  weight: ["400"],
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HitStart",
  description: "Your health, your fitness, your life.",
  icons: {
    icon: "/appicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${righteous.variable} ${inter.variable} font-sans antialiased text-white bg-dark cursor-none`}
      >
        <SmoothCursor />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
