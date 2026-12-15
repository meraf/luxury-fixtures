import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import "./luxe.css";
import ConditionalLayout from "./components/ConditionalLayout";

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "400", "500", "600"], style: ["normal", "italic"], variable: "--font-display", display: "swap" });
const body = Jost({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: "Luxury Fixtures | Chandeliers, Bathroom & Kitchen Fixtures",
  description: "Bespoke lighting, bathroom and kitchen fixtures, supplied and installed in Bishoftu.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="f-body bg-[#fafaf8] text-[#141414] antialiased min-h-screen flex flex-col justify-between">
        <ConditionalLayout>{children}</ConditionalLayout>
      </body>
    </html>
  );
}
