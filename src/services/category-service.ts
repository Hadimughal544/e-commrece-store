import { prisma } from "@/lib/prisma";

export async function getCategories() {
  return prisma.category.findMany({
    orderBy: { name: "asc" },
    include: { _count: { select: { products: true } } },
  });
}

export async function getCategoryBySlug(slug: string) {
  return prisma.category.findUnique({
    where: { slug },
    include: { _count: { select: { products: true } } },
  });
}

export async function validateCoupon(code: string) {
  const coupon = await prisma.coupon.findUnique({
    where: { code: code.toUpperCase() },
  });

  if (!coupon || !coupon.active) return null;
  if (new Date() > coupon.expirationDate) return null;

  return coupon;
}

export function calculateDiscount(
  subtotal: number,
  discount: number,
  discountType: string
): number {
  if (discountType === "FIXED") return Math.min(discount, subtotal);
  return (subtotal * discount) / 100;
}
