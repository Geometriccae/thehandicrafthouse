import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Compass, HeartHandshake, Leaf as LeafIcon, Sparkles, Sun, Star } from "lucide-react";
import hero from "@/assets/bamboo-hero.jpg";
import artisanImg from "@/assets/artisan-bamboo.jpg";
import { Reveal } from "@/components/site/Reveal";
import { Leaf } from "@/components/site/Leaf";
import { ProductCard } from "@/components/site/ProductCard";
import { useShop } from "@/lib/shop-store";
import { categories, products } from "@/data/products";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Handicraft House — Preserving Heritage. Empowering Artisans." },
      {
        name: "description",
        content:
          "Integrating handicraft into your home and surroundings isn't just a design choice; it's a lifestyle shift toward holistic wellbeing. Authentic Madhubani, Sikki Grass, Lippan, Bamboo & Warli art.",
      },
      { property: "og:title", content: "The Handicraft House — Preserving Heritage. Empowering Artisans." },
      {
        property: "og:description",
        content:
          "Preserving Heritage. Empowering Artisans. Authentic Indian handcrafted creations for home, office and holistic living.",
      },
    ],
  }),
  component: Home,
});

const CRAFT_TRADITIONS = [
  {
    name: "Madhubani Art",
    origin: "Mithila, Bihar",
    description:
      "Vibrant folk art from Mithila, hand-painted with natural dyes on paper and cloth. Each piece tells stories of deities, folklore, and nature, making it a timeless wall décor treasure.",
    culturalSignificance:
      "Traditionally painted on walls during weddings and festivals, they depict Hindu deities, folklore, and nature, symbolizing prosperity and divine blessings.",
    products: ["Paintings", "Dupattas", "Sarees", "Wall Hangings", "Accessories", "Yoga Mats"],
    categoryLink: "decor",
  },
  {
    name: "Sikki Grass Crafts",
    origin: "Rural Bihar & Eastern India",
    description:
      "Eco-friendly baskets, toys, and ornaments woven from golden Sikki grass by rural women artisans. Lightweight yet durable, perfect for sustainable living and gifting.",
    culturalSignificance:
      "These hand-crafted items are often gifted during marriages and festivals, representing fertility and abundance.",
    products: [
      "Baskets",
      "Storage Boxes",
      "Wall Hangings",
      "Kitchen Craft",
      "Ornaments",
      "Decorative Pieces",
      "Picture Frames",
      "Mats",
    ],
    categoryLink: "utility",
  },
  {
    name: "Lippan Art",
    origin: "Kutch, Gujarat",
    description:
      "A traditional decorative craft from the Kutch region of Gujarat, where artisans create intricate patterns using clay and hand-set mirrors. Its reflective designs bring warmth, elegance, and a distinctive ethnic charm to any space.",
    culturalSignificance:
      "Originating from the mud-relief walls of desert bhungas, the sparkling mirrors reflect light and invite positive energies.",
    products: [
      "Traditional Wall Murals",
      "Coasters",
      "Photo Frames",
      "Jewellery Boxes",
      "Everyday Utility Craft",
    ],
    categoryLink: "decor",
  },
  {
    name: "Bamboo Crafts",
    origin: "Assam & Northeast India",
    description:
      "One of our oldest and most sustainable handicraft traditions, showcasing the skill of artisans who transform natural bamboo into beautiful products that reflect local culture and eco-conscious living. These products are lightweight, durable, and biodegradable.",
    culturalSignificance:
      "An integral part of rural life and indigenous heritage, symbolizing resilience, endurance, and quiet harmony with nature.",
    products: [
      "Baskets",
      "Storage Organisers",
      "Trays",
      "Photo Frames",
      "Planters",
      "Serving Ware",
      "Home Décor",
    ],
    categoryLink: "utility",
  },
  {
    name: "Warli Art",
    origin: "Maharashtra",
    description:
      "A folk art form from Maharashtra, known for its simple yet expressive geometric depictions of village life, nature, festivals, and community traditions. Its timeless visual language reflects harmony between people and the natural world.",
    culturalSignificance:
      "Centuries-old tribal storytelling painted with rice paste, expressing joyful community celebrations and oneness with the cosmos.",
    products: [
      "Hand-Painted Coasters",
      "Trays",
      "Mugs",
      "Stationery",
      "Tote Bags",
      "Home Décor",
      "Accessories",
    ],
    categoryLink: "accessories",
  },
];

function Home() {
  const { products: liveProducts } = useShop();
  const allProducts = liveProducts && liveProducts.length > 0 ? liveProducts : products;
  const bestsellers = allProducts.slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={hero}
            alt="Handcrafted Indian heritage interior"
            width={1600}
            height={1000}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
        </div>
        <Leaf className="right-8 top-24 hidden h-40 w-28 text-primary-foreground md:block" />
        <Leaf className="bottom-16 right-40 hidden h-28 w-20 text-primary-foreground lg:block" delay={3} />

        <div className="relative mx-auto flex min-h-[86vh] max-w-7xl flex-col justify-center px-5 py-24 md:px-8">
          <Reveal className="max-w-3xl">
            <p className="eyebrow !text-[oklch(0.88_0.05_120)]">THE HANDICRAFT HOUSE</p>
            <h1 className="mt-4 font-display text-5xl leading-[1.08] text-[oklch(0.98_0.014_85)] md:text-7xl">
              Preserving Heritage.<br />Empowering Artisans.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[oklch(0.92_0.02_90)] md:text-lg">
              Integrating handicraft into your home and surroundings isn't just a design choice;
              it's a lifestyle shift toward holistic wellbeing.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/shop" className="btn-pill btn-solid">
                Explore the collection <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/about"
                className="btn-pill border border-[oklch(0.98_0.014_85_/_0.5)] text-[oklch(0.98_0.014_85)] hover:bg-[oklch(0.98_0.014_85_/_0.12)]"
              >
                Our story
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Holistic Wellbeing Principles */}
      <section className="border-b border-border bg-secondary/50 py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <p className="eyebrow">Living in Harmony</p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl">
              A Lifestyle Shift Toward Holistic Wellbeing
            </h2>
          </Reveal>

          <div className="grid gap-8 md:grid-cols-3">
            <Reveal delay={60} className="card-lift rounded-3xl border border-border bg-card p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-5">
                <Sun className="h-6 w-6" />
              </div>
              <h3 className="font-display text-2xl">Earth Connection</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Made with mostly natural materials, these products retain an organic warmth. Having
                these items in your living space serves as a tactile reminder of our connection to
                nature, helping to reduce stress and promote a sense of grounding.
              </p>
            </Reveal>

            <Reveal delay={120} className="card-lift rounded-3xl border border-border bg-card p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-5">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="font-display text-2xl">Aura & Energetic Healing</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                In many traditions, natural fibers are believed to hold a pious frequency compared to
                synthetic materials. Natural crafts elevate your personal space and purify the
                everyday living atmosphere.
              </p>
            </Reveal>

            <Reveal delay={180} className="card-lift rounded-3xl border border-border bg-card p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-5">
                <Compass className="h-6 w-6" />
              </div>
              <h3 className="font-display text-2xl">The Positive Vibe</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Whether it’s a sikki meditation mat or a decorative mandala on the wall, these
                crafts mirror the principles of purity and simplicity. They create an aesthetic
                support for holistic healing, mindfulness, and the flow of good energy.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Product Categories</p>
            <h2 className="mt-2 font-display text-4xl md:text-5xl">Curated for Every Space</h2>
          </div>
          <Link to="/shop" className="link-underline font-ui text-sm uppercase tracking-[0.14em]">
            Browse all categories
          </Link>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((c, i) => (
            <Reveal key={c.id} delay={i * 50}>
              <Link
                to="/shop"
                search={{ category: c.id }}
                className="zoom-frame card-lift group relative block aspect-4/3 overflow-hidden rounded-3xl border border-border"
              >
                <img
                  src={c.image}
                  alt={c.name}
                  loading="lazy"
                  width={900}
                  height={1100}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="font-display text-xl text-[oklch(0.98_0.014_85)]">{c.name}</h3>
                  <p className="mt-1 text-xs text-[oklch(0.9_0.02_90)] line-clamp-2">{c.blurb}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Craft Traditions Showcase */}
      <section className="border-t border-border bg-secondary/30 py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal className="text-center max-w-3xl mx-auto">
            <p className="eyebrow">Timeless Artistry</p>
            <h2 className="mt-2 font-display text-4xl md:text-5xl">India's Living Heritage</h2>
            <p className="mt-4 text-muted-foreground">
              Discover authentic crafts sourced directly from artisan clusters across India,
              preserving cultural wisdom and ancestral techniques.
            </p>
          </Reveal>

          <div className="mt-16 space-y-12">
            {CRAFT_TRADITIONS.map((tradition, index) => (
              <Reveal
                key={tradition.name}
                delay={index * 60}
                className="card-lift rounded-3xl border border-border bg-card p-8 md:p-10"
              >
                <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr] items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full bg-primary/10 px-3 py-1 font-ui text-xs font-semibold uppercase tracking-wider text-primary">
                        {tradition.origin}
                      </span>
                      <h3 className="font-display text-3xl">{tradition.name}</h3>
                    </div>
                    <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                      {tradition.description}
                    </p>
                    <div className="mt-4 rounded-2xl bg-secondary/60 p-4 border border-border/60">
                      <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                        Cultural Significance
                      </p>
                      <p className="mt-1 text-sm text-foreground/80">
                        {tradition.culturalSignificance}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-border bg-background p-6">
                    <p className="font-ui text-xs uppercase tracking-wider text-muted-foreground">
                      Handcrafted Creations
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {tradition.products.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-border bg-secondary/80 px-3 py-1 font-ui text-xs text-foreground"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                    <Link
                      to="/shop"
                      search={{ category: tradition.categoryLink as any }}
                      className="mt-6 inline-flex items-center gap-2 font-ui text-xs uppercase tracking-wider text-primary hover:underline"
                    >
                      Shop {tradition.name} pieces <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="grad-warm border-y border-border">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8">
          <Reveal className="text-center">
            <p className="eyebrow">Handpicked Creations</p>
            <h2 className="mt-2 font-display text-4xl md:text-5xl">Featured in the Studio</h2>
          </Reveal>
          {bestsellers.length > 0 ? (
            <>
              <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {bestsellers.map((p, i) => (
                  <Reveal key={p.id} delay={i * 70}>
                    <ProductCard product={p} />
                  </Reveal>
                ))}
              </div>
              <Reveal className="mt-12 text-center">
                <Link to="/shop" className="btn-pill btn-ghost">
                  View all products <ArrowRight className="h-4 w-4" />
                </Link>
              </Reveal>
            </>
          ) : (
            <p className="mt-8 text-center text-sm text-muted-foreground">
              New handcrafted creations arriving soon.
            </p>
          )}
        </div>
      </section>

      {/* Mission / Artisans band */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 md:grid-cols-2 md:px-8">
        <Reveal className="zoom-frame overflow-hidden rounded-[2rem]">
          <img
            src={artisanImg}
            alt="Artisans crafting heritage pieces with natural fibers"
            loading="lazy"
            width={1200}
            height={1200}
            className="h-full w-full object-cover"
          />
        </Reveal>
        <Reveal delay={120}>
          <p className="eyebrow">Our Mission</p>
          <h2 className="mt-2 font-display text-4xl leading-tight md:text-5xl">
            Preserving Heritage. Empowering Artisans.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            We work directly with artisan communities and craft clusters across India, sourcing
            authentic handcrafted products from their places of origin. Every purchase helps support
            artisan families, preserve traditional skills, and keep centuries-old craft traditions
            alive for future generations.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-6 border-t border-border pt-8">
            {[
              { n: "100%", l: "Ethical & Fair" },
              { n: "Natural", l: "Biodegradable" },
              { n: "Direct", l: "From Artisans" },
            ].map((s) => (
              <div key={s.l}>
                <p className="font-display text-3xl text-primary">{s.n}</p>
                <p className="mt-1 font-ui text-xs uppercase tracking-[0.12em] text-muted-foreground">
                  {s.l}
                </p>
              </div>
            ))}
          </div>
          <Link to="/about" className="btn-pill btn-solid mt-9">
            Read our story
          </Link>
        </Reveal>
      </section>

      {/* Philosophy banner */}
      <section className="grad-bamboo relative overflow-hidden">
        <Leaf className="-left-6 top-6 h-48 w-32 text-primary-foreground" />
        <Leaf className="-right-4 bottom-0 h-56 w-36 text-primary-foreground" delay={4} />
        <div className="relative mx-auto max-w-4xl px-5 py-24 text-center md:px-8">
          <Reveal>
            <HeartHandshake className="mx-auto h-8 w-8 text-primary-foreground" />
            <h2 className="mt-5 font-display text-4xl text-primary-foreground md:text-5xl">
              When you choose handcrafted, you become part of a larger story.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-[oklch(0.95_0.02_120)]">
              A story of culture, sustainability, empowerment, and heritage preservation. Discover
              lesser-known crafts, revive dying art forms, and create living spaces that reflect
              natural harmony.
            </p>
            <Link
              to="/shop"
              className="btn-pill mt-9 bg-[oklch(0.98_0.014_85)] text-primary hover:opacity-95"
            >
              Explore our handmade collections
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Community reviews */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <Reveal className="text-center">
          <p className="eyebrow">Kind words</p>
          <h2 className="mt-2 font-display text-4xl md:text-5xl">From Homes Embracing Craft</h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            {
              q: "The Sikki grass baskets and Madhubani artwork have transformed the aura of our home. You can feel the purity of the natural fibers.",
              n: "Ananya S.",
              c: "New Delhi",
            },
            {
              q: "The Lippan mural reflects afternoon light so beautifully. Knowing it supports an artisan family in Gujarat makes it priceless.",
              n: "Rohan M.",
              c: "Ahmedabad",
            },
            {
              q: "Authentic, biodegradable, and exceptionally well made. The Handicraft House is doing essential work keeping Indian traditions alive.",
              n: "Meera K.",
              c: "Bengaluru",
            },
          ].map((r, i) => (
            <Reveal key={r.n} delay={i * 80}>
              <figure className="card-lift h-full rounded-3xl border border-border bg-card p-7">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} className="h-4 w-4 fill-gold text-gold" />
                  ))}
                </div>
                <blockquote className="mt-4 font-display text-xl leading-snug">"{r.q}"</blockquote>
                <figcaption className="mt-5 font-ui text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  {r.n} · {r.c}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
