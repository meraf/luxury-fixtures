import "server-only";
import { prisma } from "./prisma";
import type { PublicItem, SiteData } from "./site-config";

const EMPTY: SiteData = { s: {}, items: {}, products: [], categories: [] };

/** Reads everything the public website shows, straight from the database. */
export async function getSiteData(): Promise<SiteData> {
  try {
    const [settings, items, products] = await Promise.all([
      prisma.siteSetting.findMany(),
      prisma.contentItem.findMany({ where: { visible: true }, orderBy: [{ sortOrder: "asc" }, { id: "asc" }] }),
      prisma.product.findMany({
        where: { status: "ACTIVE", showOnWebsite: true },
        orderBy: { id: "desc" },
        select: { id: true, name: true, description: true, descriptionAm: true, descriptionOm: true, image: true, sellingPrice: true, shopStock: true, warehouseStock: true, category: { select: { name: true } } },
      }),
    ]);
    const grouped: Record<string, PublicItem[]> = {};
    for (const i of items) (grouped[i.section] ??= []).push({ id: i.id, title: i.title, body: i.body, image: i.image, extra: i.extra, link: i.link, titleAm: i.titleAm, titleOm: i.titleOm, bodyAm: i.bodyAm, bodyOm: i.bodyOm });
    const pub = products.map((p) => ({
      id: p.id, name: p.name, desc: p.description ?? "", descAm: p.descriptionAm, descOm: p.descriptionOm, image: p.image, price: Number(p.sellingPrice),
      available: p.shopStock + p.warehouseStock > 0, category: p.category.name,
    }));
    return {
      s: Object.fromEntries(settings.map((x) => [x.key, x.value])),
      items: grouped,
      products: pub,
      categories: [...new Set(pub.map((p) => p.category))].sort(),
    };
  } catch (e) {
    console.error("getSiteData failed", e);
    return EMPTY;
  }
}
