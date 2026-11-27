import type { Metadata, Viewport } from "next";
import { Baskervville } from "next/font/google";
import "./globals.css";

const baskervville = Baskervville({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Santra Putra Guesthouse | Penestanan Kaja, Ubud",
  description:
    "A family-run Balinese guesthouse on an elevated hill in Penestanan Kaja, Ubud. The traveler's home since 1989.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1c1c1c",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={baskervville.variable}>{children}</body>
    </html>
  );
}
