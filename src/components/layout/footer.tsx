import Link from "next/link";
import { Container } from "@/components/store/container";
import { NewsletterSection } from "@/components/store/newsletter-section";

const footerLinks = {
  shop: [
    { href: "/products", label: "All products" },
    { href: "/products?sort=newest", label: "New in" },
    { href: "/products?featured=true", label: "Featured" },
  ],
  help: [
    { href: "/account/orders", label: "Track order" },
    { href: "#", label: "Shipping" },
    { href: "#", label: "Returns" },
    { href: "#", label: "Contact" },
  ],
  company: [
    { href: "#", label: "About" },
    { href: "#", label: "Sustainability" },
    { href: "#", label: "Privacy" },
    { href: "#", label: "Terms" },
  ],
};

export function Footer() {
  return (
    <footer className="mt-auto bg-foreground text-background">
      <div className="border-b border-white/10 py-16 md:py-20">
        <Container>
          <NewsletterSection dark />
        </Container>
      </div>

      <Container className="py-16 lg:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 lg:gap-16">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="text-2xl font-bold tracking-[-0.04em] text-background">
              STORE
            </Link>
            <p className="mt-4 text-sm text-background/60 leading-relaxed max-w-xs">
              Curated thrift fashion for those who value quality, sustainability, and timeless style.
            </p>
          </div>
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-background/40 mb-5">
                {title}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-background/70 hover:text-background transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-background/50">
          <p>&copy; {new Date().getFullYear()} STORE. All rights reserved.</p>
          <p>Designed for conscious fashion</p>
        </div>
      </Container>
    </footer>
  );
}
