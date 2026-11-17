import lamp from "@/assets/p-lamp.jpg";
import kitchen from "@/assets/p-kitchen.jpg";
import storage from "@/assets/p-storage.jpg";
import chair from "@/assets/p-chair.jpg";
import office from "@/assets/p-office.jpg";
import decor from "@/assets/p-decor.jpg";
import gift from "@/assets/p-gift.jpg";
import madhubaniImg from "@/assets/madhubani-art.jpg";
import sikkiImg from "@/assets/sikki-grass.jpg";
import lippanImg from "@/assets/lippan-art.jpg";
import bambooImg from "@/assets/bamboo-crafts.jpg";
import warliImg from "@/assets/warli-art.jpg";
import { getApiBaseUrl, PRODUCTION_API_URL } from "@/lib/api";

export type Product = {
  id: string;
  name: string;
  tagline: string;
  price: number;
  compareAt?: number | undefined;
  category: CategoryId;
  image: string;
  rating: number;
  reviews: number;
  badge?: string | undefined;
  artisan: string;
  origin: string;
  story: string;
  details: string[];
  care: string;
  dimensions: string;
  stock: number;
  sku?: string;
};

export type CategoryId =
  | "utility"
  | "decor"
  | "office"
  | "vastu"
  | "gifting"
  | "contemporary"
  | "accessories"
  | "lighting"
  | "kitchen"
  | "storage"
  | "furniture";

export function normalizeCategoryId(raw: string | undefined | null): CategoryId {
  if (!raw) return "utility";
  const s = String(raw).toLowerCase().trim().replace(/^cat_/, "");
  if (s.includes("util") || s.includes("kitchen") || s.includes("dining") || s.includes("storage") || s.includes("basket")) return "utility";
  if (s.includes("decor") || s.includes("décor") || s.includes("wall") || s.includes("mural") || s.includes("light")) return "decor";
  if (s.includes("office") || s.includes("ambience") || s.includes("desk")) return "office";
  if (s.includes("vastu") || s.includes("mandala") || s.includes("spiritual")) return "vastu";
  if (s.includes("gift")) return "gifting";
  if (s.includes("contemp") || s.includes("interior") || s.includes("furnitur") || s.includes("chair") || s.includes("table")) return "contemporary";
  if (s.includes("accessor") || s.includes("bag") || s.includes("jewel") || s.includes("saree") || s.includes("dupatta") || s.includes("mat")) return "accessories";
  return "utility";
}

export const categories: {
  id: CategoryId;
  name: string;
  blurb: string;
  image: string;
}[] = [
  { id: "utility", name: "Utility Crafts", blurb: "Baskets, boxes, trays & everyday kitchen crafts", image: sikkiImg },
  { id: "decor", name: "Home Décor", blurb: "Madhubani paintings, Lippan murals & wall accents", image: madhubaniImg },
  { id: "office", name: "Office Ambience", blurb: "Organizers, stationery & calm, focused surfaces", image: bambooImg },
  { id: "vastu", name: "Vastu Items", blurb: "Pious natural fibers, mandalas & positive energy flows", image: lippanImg },
  { id: "gifting", name: "Gifts", blurb: "Thoughtful creations carrying blessings & heritage", image: gift },
  { id: "contemporary", name: "Contemporary Interiors", blurb: "Where ancient craft meets modern living spaces", image: chair },
  { id: "accessories", name: "Accessories", blurb: "Tote bags, hand-painted dupattas, mats & jewelry", image: warliImg },
];

const STORE_PRODUCTS_CACHE_KEY = "thh-store-products-v2";

export function getCachedStoreProducts(): Product[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORE_PRODUCTS_CACHE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function setCachedStoreProducts(list: Product[]): void {
  if (typeof window === "undefined") return;
  try {
    const safe = list.map((p) => ({
      ...p,
      image: p.image && p.image.length > 200000 ? p.image.slice(0, 100) : p.image,
      images: (p as any).images
        ? (p as any).images.map((img: string) => (img.length > 200000 ? img.slice(0, 100) : img))
        : [],
    }));
    localStorage.setItem(STORE_PRODUCTS_CACHE_KEY, JSON.stringify(safe));
  } catch (e) {
    console.warn("[Products] Could not cache store products to localStorage:", e);
  }
}

// Live products array populated from cache and synchronized with MongoDB Atlas
export const products: Product[] = typeof window !== "undefined" ? getCachedStoreProducts() : [];

export function formatBackendProduct(p: any): Product {
  const fallbackImg = lamp;
  return {
    id: p._id || p.id || p.sku,
    name: p.name || "",
    tagline: p.tagline || (p.description ? p.description.slice(0, 80) : ""),
    price: Number(p.price) || 0,
    compareAt: p.compareAt ? Number(p.compareAt) : p.discountPrice ? Number(p.discountPrice) : undefined,
    category: normalizeCategoryId(p.categoryId || p.category),
    image: p.image || (p.images && p.images[0]) || fallbackImg,
    rating: Number(p.rating) || 5,
    reviews: Number(p.reviews) || 0,
    badge: p.badge || (p.stock <= (p.lowStockThreshold || 5) && p.stock > 0 ? "Low Stock" : ""),
    artisan: p.artisan || "Independent Artisan",
    origin: p.origin || "India",
    story: p.story || p.description || "",
    details: Array.isArray(p.details) && p.details.length > 0 ? p.details : [p.material || "Natural Bamboo", p.craftType || "Handmade"],
    care: p.care || p.careInstructions || "Wipe clean with a soft dry cloth.",
    dimensions: p.dimensions || "",
    stock: Number(p.stock) || 0,
    sku: p.sku || "",
  };
}

export function setGlobalProducts(list: any[]): Product[] {
  const formatted = list.map(formatBackendProduct);
  products.length = 0;
  products.push(...formatted);
  setCachedStoreProducts(formatted);
  return formatted;
}

export async function fetchStoreProducts(): Promise<Product[]> {
  try {
    const baseUrl = getApiBaseUrl();
    let res = await fetch(`${baseUrl}/products?limit=100`).catch(() => null);

    // If local proxy failed and we are on localhost, fallback to PRODUCTION_API_URL
    if (
      (!res || !res.ok) &&
      typeof window !== "undefined" &&
      (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
    ) {
      res = await fetch(`${PRODUCTION_API_URL}/products?limit=100`).catch(() => null);
    }

    if (res && res.ok) {
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        return setGlobalProducts(json.data);
      }
    }
  } catch (err) {
    console.warn("[Products] Could not fetch products from server:", err);
  }
  return products;
}

export function getProduct(id: string) {
  return products.find((p) => p.id === id);
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}
