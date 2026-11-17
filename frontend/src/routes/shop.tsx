import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowRight, BookOpen, Filter, ShoppingBag } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { ProductCard } from "@/components/site/ProductCard";
import { useShop } from "@/lib/shop-store";
import {
  categories,
  formatPrice,
  normalizeCategoryId,
  products,
  type CategoryId,
} from "@/data/products";

type Search = { category?: CategoryId | "all"; sort?: "featured" | "low" | "high" | "rating" };

export const Route = createFileRoute("/shop")({
  validateSearch: (search: Record<string, unknown>): Search => ({
    category: (search['category'] as Search['category']) || "all",
    sort: (search['sort'] as Search['sort']) || "featured",
  }),
  head: () => ({
    meta: [
      { title: "Shop Handcrafted Products — The Handicraft House" },
      {
        name: "description",
        content:
          "Browse and order handcrafted utility crafts, home décor, office ambience, vastu items, and gifts. Authentic pieces added directly by our artisans.",
      },
      { property: "og:title", content: "Shop Handcrafted Products — The Handicraft House" },
      {
        property: "og:description",
        content:
          "Order authentic Indian handicrafts, traditional art forms, and sustainable home decor directly from artisan communities.",
      },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  const { category = "all", sort = "featured" } = Route.useSearch();
  const { products: liveProducts } = useShop();
  const allProducts = liveProducts && liveProducts.length > 0 ? liveProducts : products;

  // Dynamic price ceiling calculation across current live catalogue
  const maxAvailablePrice = useMemo(() => {
    if (!allProducts || allProducts.length === 0) return 5000;
    const max = Math.max(...allProducts.map((p) => p.price || 0));
    return Math.max(max, 5000);
  }, [allProducts]);

  const [userMaxPrice, setUserMaxPrice] = useState<number | null>(null);
  const currentMaxPrice = userMaxPrice !== null ? userMaxPrice : maxAvailablePrice;

  const list = useMemo(() => {
    let out = allProducts;
    if (userMaxPrice !== null) {
      out = out.filter((p) => p.price <= userMaxPrice);
    }
    if (category !== "all") {
      const target = normalizeCategoryId(category);
      out = out.filter((p) => normalizeCategoryId(p.category) === target);
    }
    if (sort === "low") out = [...out].sort((a, b) => a.price - b.price);
    if (sort === "high") out = [...out].sort((a, b) => b.price - a.price);
    if (sort === "rating") out = [...out].sort((a, b) => b.rating - a.rating);
    return out;
  }, [allProducts, category, sort, userMaxPrice]);

  return (
    <div className="mx-auto max-w-7xl px-5 py-16 md:px-8">
      {/* Header */}
      <Reveal>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow flex items-center gap-1.5">
              <ShoppingBag className="h-3.5 w-3.5 text-primary" />
              The Storefront
            </p>
            <h1 className="mt-2 font-display text-5xl md:text-6xl">Shop Handcrafted Treasures</h1>
            <p className="mt-3 max-w-2xl text-base text-muted-foreground">
              {list.length} handcrafted piece{list.length === 1 ? "" : "s"} ready to order. Each item is
              crafted by independent artisans and shipped safely to your doorstep.
            </p>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/80 px-4 py-2 font-ui text-xs font-medium uppercase tracking-wider text-foreground hover:bg-secondary transition-colors"
          >
            <BookOpen className="h-3.5 w-3.5 text-primary" />
            Learn About Craft Traditions & Products <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </Reveal>

      {/* Main Storefront Grid */}
      <div className="mt-12 grid gap-10 lg:grid-cols-[240px_1fr]">
        {/* Sidebar Filters */}
        <aside className="space-y-8 lg:sticky lg:top-28 lg:self-start">
          <div>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-primary" />
              <h2 className="eyebrow">Category</h2>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 lg:flex-col lg:items-start">
              <Link
                to="/shop"
                search={{ category: "all", sort }}
                className={`rounded-full px-4 py-2 font-ui text-sm transition-colors ${
                  category === "all"
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-secondary text-foreground"
                }`}
              >
                All products
              </Link>
              {categories.map((c) => (
                <Link
                  key={c.id}
                  to="/shop"
                  search={{ category: c.id, sort }}
                  className={`rounded-full px-4 py-2 font-ui text-sm transition-colors ${
                    category === c.id
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-secondary text-foreground"
                  }`}
                >
                  {c.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="eyebrow">Max price</h2>
            <input
              type="range"
              min={0}
              max={maxAvailablePrice}
              step={maxAvailablePrice > 5000 ? 100 : 50}
              value={currentMaxPrice}
              onChange={(e) => setUserMaxPrice(Number(e.target.value))}
              className="mt-4 w-full accent-primary"
            />
            <p className="mt-1 font-ui text-sm text-muted-foreground">
              up to {formatPrice(currentMaxPrice)}
            </p>
          </div>

          <div>
            <h2 className="eyebrow">Sort</h2>
            <div className="mt-4 flex flex-wrap gap-2 lg:flex-col lg:items-start">
              {([
                ["featured", "Featured"],
                ["low", "Price: low to high"],
                ["high", "Price: high to low"],
                ["rating", "Top rated"],
              ] as const).map(([key, label]) => (
                <Link
                  key={key}
                  to="/shop"
                  search={{ category, sort: key }}
                  className={`rounded-full px-4 py-2 font-ui text-sm transition-colors ${
                    sort === key
                      ? "bg-secondary text-foreground font-medium"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  }`}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </aside>

        {/* Product Listing */}
        <div>
          {list.length === 0 ? (
            <div className="rounded-3xl border border-border bg-card p-12 text-center">
              <p className="text-base text-muted-foreground">
                No products found matching those filters.
              </p>
              <button
                onClick={() => setUserMaxPrice(null)}
                className="btn-pill btn-solid mt-4 text-xs"
              >
                Reset Price Filter
              </button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {list.map((p, i) => (
                <Reveal key={p.id} delay={i * 50}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
