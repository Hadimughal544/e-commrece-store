import type { Metadata } from "next";
import { CartContent } from "@/components/cart/cart-content";
import { PageHeader, Section } from "@/components/store";

export const metadata: Metadata = {
  title: "Shopping Bag",
};

export default function CartPage() {
  return (
    <>
      <PageHeader title="Your bag" subtitle="Review your selected pieces" />
      <Section className="!py-12 md:!py-16">
        <CartContent />
      </Section>
    </>
  );
}
