
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Compass, HeartHandshake, Leaf, ShoppingBag, Sparkles, Sun } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { ProductCard } from "@/components/site/ProductCard";
import { useShop } from "@/lib/shop-store";
import { categories, products } from "@/data/products";
import { CRAFT_TRADITIONS } from "@/data/crafts";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products & Craft Traditions — The Handicraft House" },
      {
        name: "description",
        content:
          "Explore traditional craft lineages and discover what products are available in our shop: Madhubani Art, Sikki Grass Crafts, Lippan Art, Bamboo Crafts, Warli Art, Mandala Art, and Kerala Murals.",
      },
      { property: "og:title", content: "Products & Craft Traditions — The Handicraft House" },
      {
        property: "og:description",
        content:
          "Cultural significance, artisan origins, and handcrafted creations available to order in our shop.",
      },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const { products: liveProducts } = useShop();
  const allProducts = liveProducts && liveProducts.length > 0 ? liveProducts : products;
  const recentStorefrontPieces = allProducts.slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-5 py-16 md:px-8">
      {/* Header */}
      <Reveal className="max-w-3xl">
        <p className="eyebrow flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          The Craft Heritage & Product Range
        </p>
        <h1 className="mt-2 font-display text-5xl md:text-6xl">
          Traditional Crafts & Available Products
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
          India is home to countless indigenous art forms, each carrying ancestral knowledge,
          spiritual depth, and master craftsmanship. Explore our traditional craft lineages, learn
          what handmade creations our artisans make, and easily order available pieces directly from
          the Shop.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/shop" className="btn-pill btn-solid">
            <ShoppingBag className="h-4 w-4" /> Go to Shop Storefront
          </Link>
          <a
            href="#craft-traditions"
            className="btn-pill border border-border bg-secondary/80 hover:bg-secondary"
          >
            Explore Craft Traditions
          </a>
        </div>
      </Reveal>

      {/* Product Categories Overview */}
      <section className="mt-16 border-t border-border pt-12">
        <Reveal>
          <p className="eyebrow">Store Categories</p>
          <h2 className="mt-1 font-display text-3xl md:text-4xl">7 Ways to Enrich Your Space</h2>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground">
            Our artisans craft pieces across seven dedicated categories for home, office, and mindful living.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, i) => (
            <Reveal
              key={c.id}
              delay={i * 40}
              className="card-lift rounded-2xl border border-border bg-card p-5 flex flex-col justify-between"
            >
              <div>
                <span className="font-ui text-[0.7rem] uppercase tracking-wider text-primary font-semibold">
                  Category {i + 1}
                </span>
                <h3 className="mt-1 font-display text-xl">{c.name}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{c.blurb}</p>
              </div>
              <Link
                to="/shop"
                search={{ category: c.id, sort: "featured" }}
                className="mt-4 inline-flex items-center gap-1.5 font-ui text-xs font-semibold text-primary hover:underline"
              >
                Shop {c.name} in Store <ArrowRight className="h-3 w-3" />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Craft Traditions Deep-Dive & Products Breakdown */}
      <section id="craft-traditions" className="mt-20 border-t border-border pt-16">
        <Reveal className="text-center max-w-2xl mx-auto">
          <p className="eyebrow">Living Heritage</p>
          <h2 className="mt-2 font-display text-4xl md:text-5xl">Craft Traditions & Products</h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Discover the origins, cultural symbolism, and the complete range of products made by our
            artisan clusters.
          </p>
        </Reveal>

        <div className="mt-12 space-y-12">
          {CRAFT_TRADITIONS.map((tradition, index) => (
            <Reveal
              key={tradition.name}
              delay={index * 50}
              className="card-lift rounded-3xl border border-border bg-card p-8 md:p-10 shadow-xs"
            >
              <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-primary/10 px-3 py-1 font-ui text-xs font-semibold uppercase tracking-wider text-primary">
                      {tradition.origin}
                    </span>
                    <h3 className="font-display text-3xl md:text-4xl">{tradition.name}</h3>
                  </div>

                  <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                    {tradition.description}
                  </p>

                  <div className="mt-5 rounded-2xl bg-secondary/70 p-4 border border-border/80">
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                      Cultural Significance
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-foreground/90">
                      {tradition.culturalSignificance}
                    </p>
                  </div>

                  {tradition.image && (
                    <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-background shadow-xs">
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <img
                          src={tradition.image}
                          alt={`${tradition.name} authentic creations reference`}
                          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                        />
                      </div>
                      {tradition.referenceCaption && (
                        <div className="p-3.5 font-ui text-xs text-muted-foreground bg-secondary/40 border-t border-border/60">
                          <span className="font-semibold text-foreground">Product Reference: </span>
                          {tradition.referenceCaption}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="rounded-2xl border border-border bg-background/90 p-6 shadow-xs lg:sticky lg:top-28">
                  <p className="font-ui text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Products Made in This Craft
                  </p>
                  <p className="mt-1 text-[0.75rem] text-muted-foreground">
                    Items created by artisans using traditional {tradition.name} techniques:
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {tradition.products.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-border bg-secondary/80 px-3 py-1 font-ui text-xs font-medium text-foreground"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 pt-5 border-t border-border">
                    <Link
                      to="/shop"
                      search={{ category: tradition.categoryLink as any, sort: "featured" }}
                      className="btn-pill btn-solid w-full justify-center text-xs"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" /> Order {tradition.name} in Shop
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Live Storefront Showcase / Quick Purchase */}
      <section className="mt-20 rounded-3xl border border-border bg-secondary/40 p-8 md:p-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Available in Store</p>
            <h2 className="mt-1 font-display text-3xl md:text-4xl">Featured Shop Products</h2>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">
              These pieces are currently available in the shop catalogue for immediate purchase and delivery.
            </p>
          </div>
          <Link to="/shop" className="btn-pill btn-solid self-start sm:self-auto text-xs">
            View All in Shop <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recentStorefrontPieces.map((p, i) => (
            <Reveal key={p.id} delay={i * 60}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <div className="mt-16 text-center">
        <p className="font-display text-2xl md:text-3xl">Ready to order handcrafted items?</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Browse our live catalog, filter by price and category, and purchase directly from the artisans.
        </p>
        <div className="mt-6">
          <Link to="/shop" className="btn-pill btn-solid !px-8 !py-3 text-sm">
            <ShoppingBag className="h-4 w-4" /> Go to Shop Storefront
          </Link>
        </div>
      </div>
    </div>
  );
}
