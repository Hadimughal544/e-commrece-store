import { Search, UserPlus, ShoppingBag } from "lucide-react";

const steps = [
  {
    icon: Search,
    step: "01",
    title: "Browse",
    description: "Explore our diverse product catalogue across all categories",
  },
  {
    icon: UserPlus,
    step: "02",
    title: "Register",
    description: "Create your free account in minutes and start shopping",
  },
  {
    icon: ShoppingBag,
    step: "03",
    title: "Place your order",
    description: "Checkout securely — we handle the rest from there",
  },
];

export function HowItWorks() {
  return (
    <section className="section-padding bg-background">
      <div className="container-market">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="section-title">How it works</h2>
          <p className="section-subtitle mx-auto mt-3">
            Three simple steps to start shopping smarter
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map(({ icon: Icon, step, title, description }) => (
            <div key={step} className="relative text-center group">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-brand/10 text-brand mb-6 group-hover:bg-brand group-hover:text-brand-foreground transition-colors duration-300">
                <Icon className="h-8 w-8" />
              </div>
              <span className="text-xs font-bold text-brand tracking-widest uppercase">{step}</span>
              <h3 className="mt-2 text-xl font-bold">{title}</h3>
              <p className="mt-2 text-muted-foreground text-sm leading-relaxed max-w-xs mx-auto">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
