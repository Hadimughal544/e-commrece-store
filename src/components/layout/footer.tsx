import Link from "next/link";
import { Share2, Globe, Mail } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const footerLinks = {
  shop: [
    { href: "/products", label: "All Products" },
    { href: "/products?sort=newest", label: "New Arrivals" },
    { href: "/products?featured=true", label: "Featured" },
  ],
  support: [
    { href: "/account", label: "My Account" },
    { href: "/account/orders", label: "Order Tracking" },
    { href: "/cart", label: "Shopping Cart" },
  ],
  company: [
    { href: "#", label: "About Us" },
    { href: "#", label: "Contact" },
    { href: "#", label: "Privacy Policy" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t bg-muted/30 mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="text-xl font-bold">
              Store<span className="text-primary">.</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              Your one-stop shop for quality products. Fast shipping, great prices, and excellent customer service.
            </p>
            <div className="mt-4 flex gap-3">
              <Link href="#" className="text-muted-foreground hover:text-foreground"><Share2 className="h-5 w-5" /></Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground"><Globe className="h-5 w-5" /></Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground"><Mail className="h-5 w-5" /></Link>
            </div>
          </div>
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-semibold capitalize mb-4">{title}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Separator className="my-8" />
        <p className="text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Store. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
