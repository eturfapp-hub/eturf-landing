import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const gaId = process.env.NEXT_PUBLIC_GA_ID;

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
  metadataBase: new URL("https://eturf.app"),

  title: {
    default: "Eturf — Book Indoor Sports Venues in Bangladesh",
    template: "%s | Eturf",
  },

  description:
    "Book indoor sports venues across Bangladesh in seconds. Eturf offers real-time availability, instant booking, bKash & Nagad payments, team management, and verified facility previews. No more phone calls — launching in Sylhet first.",

  keywords: [
    "indoor sports booking Bangladesh",
    "book sports venue Sylhet",
    "futsal court booking",
    "indoor cricket venue",
    "badminton court booking Bangladesh",
    "sports facility booking app",
    "Eturf",
    "turf booking app Bangladesh",
    "book indoor pitch",
    "sports venue reservation",
    "bKash sports payment",
    "Nagad sports booking",
    "real-time court availability",
    "Sylhet sports venues",
    "indoor football booking",
    "venue booking platform",
    "sports court near me Bangladesh",
    "team booking app",
    "venue management software Bangladesh",
    "indoor sports Sylhet",
    "book turf online Bangladesh",
  ],

  applicationName: "Eturf",
  creator: "Eturf",
  publisher: "Eturf",
  authors: [{ name: "Eturf Team", url: "https://eturf.app" }],
  category: "Sports",
  referrer: "origin-when-cross-origin",

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    title: "Eturf — Book Indoor Sports Venues in Bangladesh",
    description:
      "The elite booking platform for indoor sports venues across Bangladesh. Find the perfect pitch, check real-time availability, and secure your slot in seconds. Built for players and venue owners.",
    url: "https://eturf.app",
    siteName: "Eturf",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Eturf — Book Indoor Sports Venues in Bangladesh",
    description:
      "Find verified indoor sports venues, see real-time availability, and book your slot instantly. bKash, Nagad & roket payments. Launching in Sylhet.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-surface">
        {children}
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}', {
                  page_path: window.location.pathname,
                });
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}

