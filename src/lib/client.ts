// Small browser helpers shared by the staff screens.
export async function api<T>(url: string, init?: RequestInit & { json?: unknown }): Promise<T> {
  const res = await fetch(url, {
    ...init,
    cache: "no-store",
    headers: { ...(init?.json !== undefined ? { "Content-Type": "application/json" } : {}), ...init?.headers },
    body: init?.json !== undefined ? JSON.stringify(init.json) : init?.body,
  });
  if (res.status === 401) {
    window.location.href = `/login?next=${encodeURIComponent(window.location.pathname)}`;
    throw new Error("Please sign in again.");
  }
  const j = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((j as { error?: string }).error || "Something went wrong.");
  return j as T;
}

export const etb = (n: number) =>
  `ETB ${Number(n || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
export const num = (n: number) => Number(n || 0).toLocaleString("en-US");

export type StaffProduct = {
  id: number;
  sku: string;
  name: string;
  description: string | null;
  descriptionAm: string | null;
  descriptionOm: string | null;
  image: string;
  status: string;
  sellingPrice: number;
  costPrice?: number; // only for managers and admins
  shopStock: number;
  warehouseStock: number;
  lowStockThreshold: number;
  showOnWebsite: boolean;
  category: { id: number; name: string };
};
export type Category = { id: number; name: string };
export type Role = "ADMIN" | "MANAGER" | "CASHIER";
