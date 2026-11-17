import { Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowRight, ChevronDown, Filter, Sparkles } from "lucide-react";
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
import { CRAFT_TRADITIONS, type CraftTradition } from "@/data/crafts";

interface ProductCatalogViewProps {
  baseRoute?: "/products" | "/shop";
  initialCategory?: CategoryId | "all";
  initialSort?: "featured" | "low" | "high" | "rating";
}

export function ProductCatalogView({
  baseRoute = "/products",
  initialCategory = "all",
  initialSort = "featured",
}: ProductCatalogViewProps) {
  const { products: liveProducts } = useShop();
  const allProducts = liveProducts && liveProducts.length > 0 ? liveProducts : products;

  const [selectedCraft, setSelectedCraft] = useState<string | null>(null);
  const [showCraftDetails, setShowCraftDetails] = useState<boolean>(true);

  // Dynamic price ceiling calculation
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
    if (initialCategory !== "all") {
      const target = normalizeCategoryId(initialCategory);
      out = out.filter((p) => normalizeCategoryId(p.category) === target);
    }
    if (selectedCraft) {
      const craft = CRAFT_TRADITIONS.find((c) => c.name === selectedCraft);
      if (craft) {
        const query = craft.name.toLowerCase();
        const craftKeywords = craft.products.map((p) => p.toLowerCase());
        out = out.filter((p) => {
          const matchName = p.name.toLowerCase();
          const matchStory = (p.story || "").toLowerCase();
          const matchOrigin = (p.origin || "").toLowerCase();
          const matchTag = (p.tagline || "").toLowerCase();
          const matchCategory = normalizeCategoryId(p.category) === craft.categoryLink;
          return (
            matchName.includes(query) ||
            matchStory.includes(query) ||
            matchOrigin.includes(craft.origin.toLowerCase()) ||
            matchTag.includes(query) ||
            craftKeywords.some((kw) => matchName.includes(kw)) ||
            matchCategory
          );
        });
      }
    }
    if (initialSort === "low") out = [...out].sort((a, b) => a.price - b.price);
    if (initialSort === "high") out = [...out].sort((a, b) => b.price - a.price);
    if (initialSort === "rating") out = [...out].sort((a, b) => b.rating - a.rating);
    return out;
  }, [allProducts, initialCategory, initialSort, userMaxPrice, selectedCraft]);

  return (
    <div className="mx-auto max-w-7xl px-5 py-16 md:px-8">
      {/* Page Header */}
      <Reveal>
        <p className="eyebrow">The Handicraft House Catalog</p>
        <h1 className="mt-2 font-display text-5xl md:text-6xl">Every piece, made by hand</h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
          Preserving centuries of heritage across India. From indigenous folk arts like Madhubani,
          Lippan, and Warli to sustainable everyday utility crafts in Sikki grass and bamboo —
          explore our authentic handmade collection directly from rural artisan clusters.
        </p>
      </Reveal>

      {/* Craft Traditions Explorer Section */}
      <div className="mt-12 rounded-3xl border border-border bg-secondary/40 p-6 md:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <p className="eyebrow !text-primary">Featured Craft Heritages</p>
            </div>
            <h2 className="mt-1 font-display text-2xl md:text-3xl">Traditional Art Forms & Products</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Select a craft form to learn about its cultural significance and discover handcrafted items.
            </p>
          </div>
          <button
            onClick={() => setShowCraftDetails(!showCraftDetails)}
            className="inline-flex items-center gap-1.5 self-start rounded-full border border-border bg-background px-3.5 py-1.5 font-ui text-xs font-medium text-foreground transition-colors hover:bg-secondary sm:self-auto"
          >
            {showCraftDetails ? "Collapse Details" : "Expand Details"}
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                showCraftDetails ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>

        {/* Craft Selector Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCraft(null)}
            className={`rounded-full px-4 py-2 font-ui text-xs font-semibold uppercase tracking-wider transition-all ${
              selectedCraft === null
                ? "bg-primary text-primary-foreground shadow-xs"
                : "border border-border/80 bg-background text-muted-foreground hover:bg-secondary hover:text-foreground"
            }`}
          >
            All Craft Heritages
          </button>
          {CRAFT_TRADITIONS.map((c) => (
            <button
              key={c.name}
              onClick={() => setSelectedCraft(selectedCraft === c.name ? null : c.name)}
              className={`rounded-full px-4 py-2 font-ui text-xs font-semibold uppercase tracking-wider transition-all ${
                selectedCraft === c.name
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "border border-border/80 bg-background text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        {/* Detailed Craft Tradition Cards */}
        {showCraftDetails && (
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {CRAFT_TRADITIONS.filter((c) => !selectedCraft || c.name === selectedCraft).map((c) => (
              <div
                key={c.name}
                className={`flex flex-col justify-between rounded-2xl border bg-card p-5 transition-all ${
                  selectedCraft === c.name ? "border-primary ring-1 ring-primary" : "border-border"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-medium">{c.name}</h3>
                    <span className="rounded-full bg-primary/10 px-2.5 py-0.5 font-ui text-[0.65rem] font-semibold uppercase tracking-wider text-primary">
                      {c.origin}
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
                    {c.description}
                  </p>
                  <div className="mt-3 rounded-xl bg-secondary/60 p-2.5 text-[0.7rem] leading-relaxed text-foreground/80">
                    <span className="font-semibold text-primary">Cultural Significance: </span>
                    {c.culturalSignificance}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-border/60">
                  <p className="font-ui text-[0.65rem] uppercase tracking-wider text-muted-foreground">
                    Products:
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {c.products.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-border bg-background px-2.5 py-0.5 font-ui text-[0.65rem] text-foreground/90"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Main Catalog Section */}
      <div className="mt-14 grid gap-10 lg:grid-cols-[240px_1fr]">
        {/* Filters Sidebar */}
        <aside className="space-y-8 lg:sticky lg:top-28 lg:self-start">
          <div>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-primary" />
              <h2 className="eyebrow">Category</h2>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 lg:flex-col lg:items-start">
              <Link
                to={baseRoute}
                search={{ category: "all", sort: initialSort }}
                className={`rounded-full px-4 py-2 font-ui text-sm transition-colors ${
                  initialCategory === "all"
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-secondary text-foreground"
                }`}
              >
                All products
              </Link>
              {categories.map((c) => (
                <Link
                  key={c.id}
                  to={baseRoute}
                  search={{ category: c.id, sort: initialSort }}
                  className={`rounded-full px-4 py-2 font-ui text-sm transition-colors ${
                    initialCategory === c.id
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
                  to={baseRoute}
                  search={{ category: initialCategory, sort: key }}
                  className={`rounded-full px-4 py-2 font-ui text-sm transition-colors ${
                    initialSort === key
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

        {/* Product Cards Grid */}
        <div>
          <div className="mb-6 flex items-center justify-between border-b border-border/60 pb-4">
            <p className="font-ui text-sm text-muted-foreground">
              Showing <span className="font-semibold text-foreground">{list.length}</span> handcrafted piece
              {list.length === 1 ? "" : "s"}
              {selectedCraft ? ` in ${selectedCraft}` : ""}
            </p>
            {selectedCraft && (
              <button
                onClick={() => setSelectedCraft(null)}
                className="font-ui text-xs text-primary underline"
              >
                Clear craft filter
              </button>
            )}
          </div>

          {list.length === 0 ? (
            <div className="rounded-3xl border border-border bg-card p-12 text-center">
              <p className="text-base text-muted-foreground">
                No products match the selected criteria.
              </p>
              <button
                onClick={() => {
                  setUserMaxPrice(null);
                  setSelectedCraft(null);
                }}
                className="btn-pill btn-solid mt-4 text-xs"
              >
                Reset Filters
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
