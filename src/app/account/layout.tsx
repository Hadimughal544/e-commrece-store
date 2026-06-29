import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/store";
import { User, Package, Heart, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

const accountLinks = [
  { href: "/account", label: "Profile", icon: User },
  { href: "/account/orders", label: "Orders", icon: Package },
  { href: "/account/wishlist", label: "Wishlist", icon: Heart },
  { href: "/account/settings", label: "Settings", icon: Settings },
];

export default async function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session) redirect("/login");

  return (
    <>
      <Navbar />
      <div className="bg-surface min-h-screen flex-1">
        <Container className="py-12 md:py-16 lg:py-20">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-2">Account</p>
            <h1 className="text-section-title">Hello, {session.user.name?.split(" ")[0]}</h1>
          </div>
          <div className="grid gap-10 lg:grid-cols-4 lg:gap-12">
            <aside>
              <nav className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
                {accountLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "flex items-center gap-3 rounded-full px-5 py-3 text-sm font-medium whitespace-nowrap transition-all",
                      "text-muted-foreground hover:text-foreground hover:bg-background"
                    )}
                  >
                    <link.icon className="h-4 w-4" />
                    {link.label}
                  </Link>
                ))}
              </nav>
            </aside>
            <div className="lg:col-span-3">{children}</div>
          </div>
        </Container>
      </div>
      <Footer />
    </>
  );
}
