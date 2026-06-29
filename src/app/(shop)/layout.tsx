import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { PageTransitionWrapper } from "@/components/motion/page-transition-wrapper";

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <PageTransitionWrapper>{children}</PageTransitionWrapper>
      </main>
      <Footer />
    </>
  );
}
