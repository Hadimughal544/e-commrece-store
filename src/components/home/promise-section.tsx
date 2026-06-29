import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const promises = [
  "Free to join",
  "Safe & secure checkout",
  "Easy to buy and sell",
  "Quality guaranteed products",
];

export function PromiseSection() {
  return (
    <section className="section-padding bg-primary text-primary-foreground">
      <div className="container-market">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              Our Promise
            </h2>
            <p className="mt-5 text-primary-foreground/80 text-base md:text-lg leading-relaxed">
              Store makes buying quality products simple for everyone. Connect with trusted
              vendors, discover unique products, enjoy fast shipping, and flexible payment
              options — all in one easy-to-use marketplace.
            </p>
            <ul className="mt-8 space-y-3">
              {promises.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm md:text-base font-medium">
                  <CheckCircle2 className="h-5 w-5 text-brand shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <Button asChild className="btn-brand mt-8 h-11 px-8">
              <Link href="/products">Start Shopping</Link>
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { value: "10K+", label: "Products" },
              { value: "5K+", label: "Happy Customers" },
              { value: "50+", label: "Categories" },
              { value: "24/7", label: "Support" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-primary-foreground/10 backdrop-blur-sm p-6 text-center border border-primary-foreground/10"
              >
                <p className="text-3xl md:text-4xl font-extrabold text-brand">{stat.value}</p>
                <p className="mt-1 text-sm text-primary-foreground/70 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
