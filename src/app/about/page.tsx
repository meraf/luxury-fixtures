import AboutClient from "@/components/about/AboutClient";
import { getSiteData } from "@/lib/site-data";

export const revalidate = 60;
export const metadata = { title: "About | Luxury Fixtures" };

export default async function About() {
  return <AboutClient d={await getSiteData()} />;
}
