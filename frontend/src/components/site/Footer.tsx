import { Link } from "@tanstack/react-router";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import logoImg from "@/assets/logo.png";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-secondary/50">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-4 md:px-8">
        <div className="md:col-span-1">
          <div className="flex items-center gap-3">
            <img
              src={logoImg}
              alt="The Handicraft House"
              width={48}
              height={48}
              className="h-12 w-auto rounded-lg object-contain bg-white p-0.5 shadow-xs border border-border/50"
            />
            <span className="font-brand text-[1.35rem] leading-none tracking-tight">
              The Handicraft <span className="text-primary not-italic">House</span>
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Authentic handcrafted creations from independent artisan communities across India, preserving centuries of heritage.
          </p>
        </div>

        <div>
          <h4 className="eyebrow">Shop & Explore</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li><Link to="/shop" className="link-underline hover:text-foreground">Shop Store</Link></li>
            <li><Link to="/products" className="link-underline hover:text-foreground">Products & Crafts</Link></li>
            <li><Link to="/collections" className="link-underline hover:text-foreground">Collections</Link></li>
            <li><Link to="/wishlist" className="link-underline hover:text-foreground">Wishlist</Link></li>
            <li><Link to="/cart" className="link-underline hover:text-foreground">Cart</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="eyebrow">Company</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li><Link to="/about" className="link-underline hover:text-foreground">Our story</Link></li>
            <li><Link to="/artisans" className="link-underline hover:text-foreground">Artisans</Link></li>
            <li><Link to="/sustainability" className="link-underline hover:text-foreground">Sustainability</Link></li>
            <li><Link to="/contact" className="link-underline hover:text-foreground">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="eyebrow">Reach us</h4>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-primary" />
              <a href="tel:+919962451983" className="hover:text-foreground">+91 99624 51983</a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-primary" />
              <a href="mailto:contact@thehandicrafthouse.com" className="hover:text-foreground">contact@thehandicrafthouse.com</a>
            </li>
            <li className="flex items-center gap-2.5">
              <Instagram className="h-4 w-4 text-primary" />
              <span>@thehandicrafthouse</span>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 text-primary" />
              <span>The Handicraft House, India</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 font-ui text-xs text-muted-foreground md:flex-row md:items-center md:justify-between md:px-8">
          <p>© {new Date().getFullYear()} The Handicraft House. Preserving Heritage. Empowering Artisans.</p>
          <p>Ethnic · Eco-friendly · Biodegradable · Sustainable</p>
        </div>
      </div>
    </footer>
  );
}
