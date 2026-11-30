import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import hero from "@/assets/bamboo-hero.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — The Handicraft House" },
      {
        name: "description",
        content:
          "Preserving Heritage. Empowering Artisans. We connect authentic Indian craft traditions with modern conscious living.",
      },
      { property: "og:title", content: "About Us — The Handicraft House" },
      { property: "og:description", content: "Preserving Heritage. Empowering Artisans." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-20 md:px-8">
      <Reveal>
        <p className="eyebrow">About us</p>
        <h1 className="mt-2 font-display text-5xl leading-tight md:text-6xl">
          Preserving Heritage. Empowering Artisans.
        </h1>
        <p className="mt-4 text-xl text-primary font-serif italic">
          Celebrating India's extraordinary craftsmanship, one handmade creation at a time.
        </p>
      </Reveal>

      <Reveal delay={100} className="zoom-frame mt-12 overflow-hidden rounded-[2rem] shadow-soft">
        <img
          src={hero}
          alt="Artisan workshop and handcrafted living"
          loading="lazy"
          width={1600}
          height={1000}
          className="w-full object-cover"
        />
      </Reveal>

      <Reveal delay={140} className="mt-12 space-y-6 text-lg leading-relaxed text-muted-foreground">
        <p>
          India is home to countless indigenous art and craft traditions, each carrying generations
          of knowledge, culture, and craftsmanship. Yet many of these treasured art forms are
          gradually fading as artisans struggle to find sustainable markets and fair opportunities for
          their work.
        </p>
        <p>
          Our platform was born from a simple belief: beautiful handmade products deserve to be
          cherished, and the artisans behind them deserve recognition, respect, and fair value for
          their skills.
        </p>
        <p>
          We work directly with artisan communities and craft clusters across India, sourcing authentic
          handcrafted products from their places of origin. From tribal paintings and bamboo crafts to
          handwoven textiles and traditional home décor, every product we offer reflects the heritage
          of the region and the hands that created it.
        </p>
        <p>
          Our focus is on ethnic, eco-friendly, biodegradable, and sustainable products that bring the
          beauty of traditional craftsmanship into modern living. By connecting artisans directly with
          conscious buyers, we aim to make genuine products accessible at reasonable prices without
          compromising the dignity and livelihood of the makers.
        </p>
        <p>
          Every purchase helps support artisan families, preserve traditional skills, and keep
          centuries-old craft traditions alive for future generations. When you choose handcrafted,
          you are not just buying a product. You are becoming part of a larger story of culture,
          sustainability, empowerment, and heritage preservation.
        </p>
        <p>
          We are committed to discovering and promoting lesser-known crafts, reviving dying art forms,
          and creating a marketplace where tradition and contemporary lifestyles come together.
        </p>
        <p className="font-medium text-foreground text-xl pt-2">
          Join us in celebrating India's extraordinary craftsmanship, one handmade creation at a time.
        </p>
      </Reveal>

      <Reveal delay={180} className="mt-12 flex flex-wrap gap-3">
        <Link to="/shop" className="btn-pill btn-solid">
          Explore the collection
        </Link>
        <Link to="/contact" className="btn-pill btn-ghost">
          Talk to the studio
        </Link>
      </Reveal>
    </div>
  );
}
