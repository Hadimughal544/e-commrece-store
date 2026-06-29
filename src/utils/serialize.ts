/** Convert Prisma Decimal fields to plain numbers for Server → Client Component props. */
export function toNumber(value: unknown): number {
  if (value == null) return 0;
  if (typeof value === "number") return value;
  if (typeof value === "string") return parseFloat(value);
  if (typeof value === "object" && value !== null && "toNumber" in value) {
    return (value as { toNumber: () => number }).toNumber();
  }
  return Number(value);
}

export function serializeProduct<T extends { price: unknown; comparePrice?: unknown | null }>(
  product: T
): Omit<T, "price" | "comparePrice"> & { price: number; comparePrice: number | null } {
  return {
    ...product,
    price: toNumber(product.price),
    comparePrice: product.comparePrice != null ? toNumber(product.comparePrice) : null,
  };
}

export function serializeProducts<T extends { price: unknown; comparePrice?: unknown | null }>(
  products: T[]
) {
  return products.map(serializeProduct);
}
