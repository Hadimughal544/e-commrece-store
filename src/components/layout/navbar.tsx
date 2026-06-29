"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import {
  ShoppingBag,
  Heart,
  User,
  Menu,
  Package,
  LayoutDashboard,
  Search,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ThemeToggle } from "./theme-toggle";
import { SearchBar } from "./search-bar";
import { Container } from "@/components/store/container";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/products", label: "Shop" },
  { href: "/products?sort=newest", label: "New In" },
  { href: "/products?featured=true", label: "Featured" },
];

function AnimatedBadge({ count }: { count: number }) {
  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0 }}
          className="absolute -top-0.5 -right-0.5"
        >
          <Badge className="h-4 min-w-4 rounded-full bg-primary text-primary-foreground border-0 px-1 text-[9px] font-bold flex items-center justify-center">
            {count > 9 ? "9+" : count}
          </Badge>
        </motion.span>
      )}
    </AnimatePresence>
  );
}

export function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session } = useSession();
  const cartCount = useCartStore((s) => s.getItemCount());
  const wishlistCount = useWishlistStore((s) => s.items.length);
  const [scrolled, setScrolled] = useState(false);
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || !isHome;

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-500",
        solid
          ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <Container>
        <div className="flex h-20 items-center gap-6 lg:gap-10">
          <Sheet>
            <SheetTrigger
              className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "lg:hidden -ml-2")}
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">Menu</span>
            </SheetTrigger>
            <SheetContent side="left" className="w-full max-w-sm p-0">
              <div className="p-8 border-b border-border">
                <SheetTitle className="text-2xl font-bold tracking-tight">
                  STORE
                </SheetTitle>
              </div>
              <nav className="flex flex-col p-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="px-4 py-4 text-lg font-medium border-b border-border/50 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link href="/cart" className="px-4 py-4 text-lg font-medium hover:text-primary">
                  Bag ({cartCount})
                </Link>
                <Link href="/wishlist" className="px-4 py-4 text-lg font-medium hover:text-primary">
                  Wishlist ({wishlistCount})
                </Link>
              </nav>
              <div className="p-6 mt-auto border-t border-border">
                <SearchBar />
              </div>
            </SheetContent>
          </Sheet>

          <Link
            href="/"
            className="text-2xl lg:text-3xl font-bold tracking-[-0.04em] shrink-0 hover:opacity-80 transition-opacity"
          >
            STORE
          </Link>

          <nav className="hidden lg:flex items-center gap-8 flex-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-1 group"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-primary transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          <div className="hidden md:block flex-1 max-w-xs lg:max-w-sm">
            <SearchBar />
          </div>

          <div className="flex items-center gap-1 sm:gap-2 ml-auto">
            <Button variant="ghost" size="icon" asChild className="md:hidden rounded-full">
              <Link href="/products">
                <Search className="h-5 w-5" />
              </Link>
            </Button>
            <ThemeToggle />

            <Button variant="ghost" size="icon" asChild className="relative rounded-full hover:bg-accent">
              <Link href="/wishlist" aria-label="Wishlist">
                <Heart className="h-5 w-5" />
                <AnimatedBadge count={wishlistCount} />
              </Link>
            </Button>

            <Button variant="ghost" size="icon" asChild className="relative rounded-full hover:bg-accent">
              <Link href="/cart" aria-label="Shopping bag">
                <ShoppingBag className="h-5 w-5" />
                <AnimatedBadge count={cartCount} />
              </Link>
            </Button>

            {session ? (
              <DropdownMenu>
                <DropdownMenuTrigger
                  className={cn(
                    buttonVariants({ variant: "ghost" }),
                    "rounded-full h-10 w-10 p-0 ml-1"
                  )}
                >
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={session.user.avatar ?? undefined} />
                    <AvatarFallback className="bg-accent text-primary text-sm font-bold">
                      {session.user.name?.[0] ?? "U"}
                    </AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 rounded-xl mt-2">
                  <div className="px-3 py-3">
                    <p className="text-sm font-semibold">{session.user.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{session.user.email}</p>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => router.push("/account")}>
                    <User className="mr-2 h-4 w-4" />Account
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push("/account/orders")}>
                    <Package className="mr-2 h-4 w-4" />Orders
                  </DropdownMenuItem>
                  {session.user.role === "ADMIN" && (
                    <DropdownMenuItem onClick={() => router.push("/admin")}>
                      <LayoutDashboard className="mr-2 h-4 w-4" />Admin
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => signOut({ callbackUrl: "/" })}>
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button asChild size="sm" className="btn-premium h-9 px-5 ml-1 hidden sm:inline-flex text-xs">
                <Link href="/login">Sign in</Link>
              </Button>
            )}
          </div>
        </div>
      </Container>
    </header>
  );
}
