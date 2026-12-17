import CatalogClient from "@/components/catalog/CatalogClient";
import { getSiteData } from "@/lib/site-data";

export const revalidate = 60;
export const metadata = { title: "Catalog | Luxury Fixtures" };

export default async function CatalogPage() {
  const { s } = await getSiteData();
  return <CatalogClient s={s} />;
}
