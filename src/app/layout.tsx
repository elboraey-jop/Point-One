import type { Metadata, Viewport } from "next";
import {
  Alexandria,
  Amiri,
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  display: "swap",
});

const alexandria = Alexandria({
  variable: "--font-alexandria",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#faf3eb",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "Point One | Coffee, Bakery & More — Samannoud",
  description:
    "Point One Cafe in Samannoud next to Mahkamet Samannoud. Specialty coffee, fresh croissants, desserts, and online ordering for pickup or delivery.",
  keywords: [
    "Point One",
    "Point One Samannoud",
    "بوينت وان",
    "بوينت وان سمنود",
    "كافيه سمنود",
    "Coffee Bakery Samannoud",
  ],
  openGraph: {
    title: "Point One | Coffee, Bakery & More",
    description: "Made for slow mornings in Samannoud. Explore the menu and order online.",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${cormorant.variable} ${jakarta.variable} ${amiri.variable} ${alexandria.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-cream text-ink">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
