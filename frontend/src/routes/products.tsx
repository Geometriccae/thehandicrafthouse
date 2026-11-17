import { createFileRoute } from "@tanstack/react-router";
import { ProductCatalogView } from "@/components/site/ProductCatalogView";
import type { CategoryId } from "@/data/products";

type Search = { category?: CategoryId | "all"; sort?: "featured" | "low" | "high" | "rating" };

export const Route = createFileRoute("/products")({
  validateSearch: (search: Record<string, unknown>): Search => ({
    category: (search['category'] as Search['category']) || "all",
    sort: (search['sort'] as Search['sort']) || "featured",
  }),
  head: () => ({
    meta: [
      { title: "Handcrafted Products & Indigenous Crafts — The Handicraft House" },
      {
        name: "description",
        content:
          "Explore Madhubani Art, Sikki Grass, Lippan Art, Bamboo Crafts, and Warli Art. Shop authentic handmade creations crafted by rural artisans across India.",
      },
      { property: "og:title", content: "Handcrafted Products — The Handicraft House" },
      {
        property: "og:description",
        content:
          "Authentic Indian handicrafts, traditional art forms, and sustainable home decor directly from artisan communities.",
      },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const { category = "all", sort = "featured" } = Route.useSearch();
  return <ProductCatalogView baseRoute="/products" initialCategory={category} initialSort={sort} />;
}
