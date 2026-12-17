import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import "./luxe.css";
import ConditionalLayout from "@/components/ConditionalLayout";
import { getSiteData } from "@/lib/site-data";

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "400", "500", "600"], style: ["normal", "italic"], variable: "--font-display", display: "swap" });
const body = Jost({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-body", display: "swap" });

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Luxury Fixtures | Chandeliers, Bathroom & Kitchen Fixtures",
  description: "Bespoke lighting, bathroom and kitchen fixtures, supplied and installed in Bishoftu.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#0a0a0a" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { s } = await getSiteData();
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="f-body flex min-h-screen flex-col justify-between overflow-x-hidden bg-[#fafaf8] text-[#141414] antialiased">
        <ConditionalLayout s={s}>{children}</ConditionalLayout>
      </body>
    </html>
  );
}
