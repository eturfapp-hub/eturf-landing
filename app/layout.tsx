import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PitchPerfect BD — Book Indoor Sports Venues in Seconds",
  description:
    "The elite booking platform for indoor sports venues across Bangladesh. Find the perfect pitch, check real-time availability, and secure your slot in seconds. MVP in development — join the waitlist.",
  openGraph: {
    title: "PitchPerfect BD — Book Indoor Sports Venues in Seconds",
    description:
      "Digitizing the urban sports ecosystem of Bangladesh. Built for players and venue owners.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-surface">{children}</body>
    </html>
  );
}
