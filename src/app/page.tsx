import HomeClient from "@/components/home/HomeClient";
import { getSiteData } from "@/lib/site-data";

export const revalidate = 60;

export default async function Home() {
  return <HomeClient d={await getSiteData()} />;
}
