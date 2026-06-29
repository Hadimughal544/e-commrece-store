import type { Metadata } from "next";
import { CheckoutForm } from "@/components/checkout/checkout-form";
import { PageHeader, Section } from "@/components/store";

export const metadata: Metadata = {
  title: "Checkout",
};

export default function CheckoutPage() {
  return (
    <>
      <PageHeader title="Checkout" subtitle="Complete your order securely" />
      <Section className="!py-12 md:!py-16">
        <CheckoutForm />
      </Section>
    </>
  );
}
