import type { Metadata } from "next";
import { Instrument_Serif, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import "./luxe.css";
import ConditionalLayout from "./components/ConditionalLayout";

const display = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-display", display: "swap" });
const body = Hanken_Grotesk({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: "Luxury Fixtures | Chandeliers, Bathroom & Kitchen Fixtures",
  description: "Bespoke lighting, bathroom and kitchen fixtures, supplied and installed in Bishoftu.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="f-body bg-[#0b1013] text-[#f3efe6] antialiased min-h-screen flex flex-col justify-between">
        <ConditionalLayout>{children}</ConditionalLayout>
      </body>
    </html>
  );
}
