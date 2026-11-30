import madhubaniImg from "@/assets/madhubani-art.jpg";
import sikkiImg from "@/assets/sikki-grass.jpg";
import lippanImg from "@/assets/lippan-art.jpg";
import bambooImg from "@/assets/bamboo-crafts.jpg";
import warliImg from "@/assets/warli-art.jpg";

export type CraftTradition = {
  name: string;
  origin: string;
  description: string;
  culturalSignificance: string;
  products: string[];
  categoryLink: string;
  image?: string;
  referenceCaption?: string;
};

export const CRAFT_TRADITIONS: CraftTradition[] = [
  {
    name: "Madhubani Art",
    origin: "Mithila, Bihar",
    description:
      "Vibrant folk art from Mithila, hand-painted with natural dyes on paper and cloth. Each piece tells stories of deities, folklore, and nature, making it a timeless wall décor treasure.",
    culturalSignificance:
      "Traditionally painted on walls during weddings and festivals, they depict Hindu deities, folklore, and nature, symbolizing prosperity and divine blessings.",
    products: [
      "Paintings",
      "Dupattas",
      "Sarees",
      "Wall Hangings",
      "Accessories",
      "Yoga Mats",
    ],
    categoryLink: "decor",
    image: madhubaniImg,
    referenceCaption:
      "Framed hand-painted Peacock wall art, traditional temple tiles, and natural organic cotton dupatta.",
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
    image: sikkiImg,
    referenceCaption:
      "Handwoven golden Sikki grass storage boxes, handcrafted multi-tier utility baskets, and ornamental lids.",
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
    image: lippanImg,
    referenceCaption:
      "Intricate traditional circular mirror wall mural, handcrafted relief coasters, and embellished clay jewelry box.",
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
    image: bambooImg,
    referenceCaption:
      "Eco-friendly woven storage organizers, handcrafted tea tray, natural indoor planters, and wooden picture frame.",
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
    image: warliImg,
    referenceCaption:
      "Hand-painted terracotta mugs, artisanal canvas tote bag with Tarpa dance motif, coasters, and tribal stationery.",
  },
  {
    name: "Mandala Art",
    origin: "Spiritual Tradition",
    description:
      "A timeless artistic tradition centred around intricate geometric patterns that symbolize balance, harmony, and spiritual well-being. Each design reflects mindfulness and creativity, transforming simple forms into visually captivating works of art.",
    culturalSignificance:
      "Centered on intricate sacred geometry that symbolizes balance, harmony, and spiritual well-being, reflecting mindfulness and positive energy flow.",
    products: [
      "Tea coasters",
      "Trays",
      "Wall clocks",
      "Notebooks",
      "Lamps",
      "Planters",
      "Tableware",
      "Home décor accessories",
    ],
    categoryLink: "vastu",
  },
  {
    name: "Kerala Murals",
    origin: "Kerala",
    description:
      "A classical painting tradition of Kerala, renowned for its vibrant colours, intricate detailing, and depictions of mythological stories, deities, and spiritual themes. Rooted in temple and palace traditions, it reflects the rich cultural and artistic heritage of the region.",
    culturalSignificance:
      "Rooted in ancient temple and palace fresco traditions, renowned for vibrant natural colours and depictions of deities, mythology, and spiritual heritage.",
    products: [
      "Wall plates",
      "Bookmarks",
      "Lamps",
      "Clocks",
      "Home décor accessories",
    ],
    categoryLink: "decor",
  },
];
