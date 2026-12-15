import type { Metadata } from "next";
import { Bodoni_Moda, Jost } from "next/font/google";
import "./globals.css";
import ConditionalLayout from "./components/ConditionalLayout";

const display = Bodoni_Moda({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Jost({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: "LUXURY FIXTURES | Chandeliers, Bathroom & Kitchen Fixtures",
  description: "Bespoke architectural lighting, bathroom and kitchen fixtures, supplied and installed in Bishoftu.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="bg-[#0a0b0d] text-[#f4ebd9] antialiased min-h-screen flex flex-col justify-between">
        <ConditionalLayout>
          {children}
        </ConditionalLayout>
      </body>
    </html>
  );
}
