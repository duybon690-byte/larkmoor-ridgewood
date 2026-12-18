import type { Metadata } from "next";
import { Libre_Franklin, Lora } from "next/font/google";
import "./globals.css";

const libreFranklin = Libre_Franklin({
  subsets: ["latin"],
  weight: ["400", "500", "600", "800"],
  variable: "--font-libre",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["500"],
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
});

const title = "Financial Advisors in Ridgewood, NJ | Larkmoor Financial";
const description =
  "Meet Larkmoor Financial's Ridgewood, New Jersey team. Fee-only financial planning, retirement and investment management for Bergen County families.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_US",
    siteName: "Larkmoor Financial",
    images: [
      {
        url: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=80",
        alt: "Suburban home representing Larkmoor Financial in Ridgewood, New Jersey",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${libreFranklin.variable} ${lora.variable}`}>
      <body className="min-h-full bg-white font-sans text-char">{children}</body>
    </html>
  );
}
