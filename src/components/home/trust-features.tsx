import { CreditCard, ShieldCheck, Headphones } from "lucide-react";

const features = [
  {
    icon: CreditCard,
    title: "Flexible Payments",
    description: "Secure checkout with multiple payment options",
  },
  {
    icon: ShieldCheck,
    title: "Secure Shopping",
    description: "100% protected transactions & buyer guarantee",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    description: "Expert help whenever you need it",
  },
];

export function TrustFeatures() {
  return (
    <section className="border-y border-border/60 bg-muted/30">
      <div className="container-market py-10 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
          {features.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex flex-col items-center text-center md:items-start md:text-left md:flex-row md:gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand/10 text-brand mb-4 md:mb-0">
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-foreground">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
