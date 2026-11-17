import { createFileRoute } from "@tanstack/react-router";
import { ProductCatalogView } from "@/components/site/ProductCatalogView";
import type { CategoryId } from "@/data/products";

type Search = { category?: CategoryId | "all"; sort?: "featured" | "low" | "high" | "rating" };

export const Route = createFileRoute("/shop")({
  validateSearch: (search: Record<string, unknown>): Search => ({
    category: (search['category'] as Search['category']) || "all",
    sort: (search['sort'] as Search['sort']) || "featured",
  }),
  head: () => ({
    meta: [
      { title: "Shop Handcrafted Products & Indigenous Crafts — The Handicraft House" },
      {
        name: "description",
        content:
          "Browse handcrafted utility crafts, home décor, office ambience, vastu items, and gifts. Filter by category, craft heritage, and price.",
      },
      { property: "og:title", content: "Shop Handcrafted Products — The Handicraft House" },
      {
        property: "og:description",
        content: "Handmade authentic Indian crafts, folk arts, and sustainable living from independent artisans.",
      },
    ],
  }),
  component: Shop,
});

function Shop() {
  const { category = "all", sort = "featured" } = Route.useSearch();
  return <ProductCatalogView baseRoute="/shop" initialCategory={category} initialSort={sort} />;
}
