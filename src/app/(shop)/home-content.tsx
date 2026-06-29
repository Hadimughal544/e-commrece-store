import {
  HeroSection,
  Section,
  SectionTitle,
  CategoryCard,
  ProductCard,
  StatsSection,
  TestimonialCarousel,
  FAQAccordion,
} from "@/components/store";
import type { getFeaturedProducts, getNewArrivals, getBestSellers } from "@/services/product-service";
import type { getCategories } from "@/services/category-service";

interface HomeContentProps {
  featured: Awaited<ReturnType<typeof getFeaturedProducts>>;
  newArrivals: Awaited<ReturnType<typeof getNewArrivals>>;
  bestSellers: Awaited<ReturnType<typeof getBestSellers>>;
  categories: Awaited<ReturnType<typeof getCategories>>;
}

function ProductGrid({ products }: { products: Parameters<typeof ProductCard>[0]["product"][] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
      {products.map((product, i) => (
        <ProductCard key={product.id} product={product} index={i} />
      ))}
    </div>
  );
}

export default function HomeContent({
  featured,
  newArrivals,
  bestSellers,
  categories,
}: HomeContentProps) {
  return (
    <>
      <HeroSection />

      {categories.length > 0 && (
        <Section variant="muted">
          <SectionTitle
            title="Shop by category"
            subtitle="Explore curated collections — from vintage denim to timeless outerwear"
            href="/products"
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
            {categories.map((cat, i) => (
              <CategoryCard
                key={cat.id}
                id={cat.id}
                name={cat.name}
                slug={cat.slug}
                image={cat.image}
                productCount={cat._count.products}
                index={i}
              />
            ))}
          </div>
        </Section>
      )}

      {bestSellers.length > 0 && (
        <Section>
          <SectionTitle
            title="Trending now"
            subtitle="The pieces everyone is talking about"
            href="/products"
          />
          <ProductGrid products={bestSellers} />
        </Section>
      )}

      {featured.length > 0 && (
        <Section variant="muted">
          <SectionTitle
            title="Editor's picks"
            subtitle="Hand-selected standout pieces from our curators"
            href="/products?featured=true"
          />
          <ProductGrid products={featured} />
        </Section>
      )}

      <Section>
        <StatsSection />
      </Section>

      {newArrivals.length > 0 && (
        <Section variant="muted">
          <SectionTitle
            title="Just dropped"
            subtitle="Fresh arrivals — once they're gone, they're gone"
            href="/products?sort=newest"
          />
          <ProductGrid products={newArrivals} />
        </Section>
      )}

      <Section>
        <SectionTitle title="What our community says" align="center" />
        <TestimonialCarousel />
      </Section>

      <Section variant="muted">
        <SectionTitle title="Questions" align="center" subtitle="Everything you need to know" />
        <FAQAccordion />
      </Section>
    </>
  );
}
