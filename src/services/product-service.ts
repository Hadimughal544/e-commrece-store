import { prisma } from "@/lib/prisma";
import type { ProductFilters, PaginatedResult } from "@/types";
import type { Prisma } from "@/generated/prisma/client";
import { serializeProduct, serializeProducts } from "@/utils/serialize";

const ITEMS_PER_PAGE = 12;

export async function getProducts(filters: ProductFilters = {}) {
  const {
    category,
    minPrice,
    maxPrice,
    rating,
    inStock,
    search,
    sort = "newest",
    page = 1,
    limit = ITEMS_PER_PAGE,
  } = filters;

  const where: Prisma.ProductWhereInput = {};

  if (category) where.category = { slug: category };
  if (minPrice !== undefined || maxPrice !== undefined) {
    where.price = {};
    if (minPrice !== undefined) where.price.gte = minPrice;
    if (maxPrice !== undefined) where.price.lte = maxPrice;
  }
  if (inStock) where.quantity = { gt: 0 };
  if (search) {
    where.OR = [
      { name: { contains: search, mode: "insensitive" } },
      { description: { contains: search, mode: "insensitive" } },
    ];
  }
  if (rating) {
    where.reviews = { some: { rating: { gte: rating } } };
  }

  const orderBy: Prisma.ProductOrderByWithRelationInput = (() => {
    switch (sort) {
      case "price-asc":
        return { price: "asc" };
      case "price-desc":
        return { price: "desc" };
      case "name":
        return { name: "asc" };
      case "rating":
        return { reviews: { _count: "desc" } };
      default:
        return { createdAt: "desc" };
    }
  })();

  const [items, total] = await Promise.all([
    prisma.product.findMany({
      where,
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
      include: {
        category: true,
        reviews: { select: { rating: true } },
      },
    }),
    prisma.product.count({ where }),
  ]);

  const productsWithRating = items.map((product) => {
    const avgRating =
      product.reviews.length > 0
        ? product.reviews.reduce((sum, r) => sum + r.rating, 0) / product.reviews.length
        : 0;
    const { reviews, ...rest } = product;
    return serializeProduct({ ...rest, avgRating, reviewCount: reviews.length });
  });

  return {
    items: productsWithRating,
    total,
    page,
    totalPages: Math.ceil(total / limit),
  } satisfies PaginatedResult<(typeof productsWithRating)[0]>;
}

export async function getProductBySlug(slug: string) {
  const product = await prisma.product.findUnique({
    where: { slug },
    include: {
      category: true,
      variants: true,
      reviews: {
        include: { user: { select: { name: true, avatar: true } } },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!product) return null;

  const avgRating =
    product.reviews.length > 0
      ? product.reviews.reduce((sum, r) => sum + r.rating, 0) / product.reviews.length
      : 0;

  return serializeProduct({ ...product, avgRating });
}

export async function getFeaturedProducts(limit = 8) {
  const products = await prisma.product.findMany({
    where: { featured: true },
    take: limit,
    include: { category: true, reviews: { select: { rating: true } } },
    orderBy: { createdAt: "desc" },
  });
  return serializeProducts(products);
}

export async function getNewArrivals(limit = 8) {
  const products = await prisma.product.findMany({
    take: limit,
    include: { category: true, reviews: { select: { rating: true } } },
    orderBy: { createdAt: "desc" },
  });
  return serializeProducts(products);
}

export async function getBestSellers(limit = 8) {
  try {
    const results = await prisma.orderItem.groupBy({
      by: ["productId"],
      _sum: { quantity: true },
      orderBy: { _sum: { quantity: "desc" } },
      take: limit,
    });

    if (results.length === 0) {
      return getFeaturedProducts(limit);
    }

    const productIds = results.map((r) => r.productId);
    const products = await prisma.product.findMany({
      where: { id: { in: productIds } },
      include: { category: true, reviews: { select: { rating: true } } },
    });

    return serializeProducts(productIds
      .map((id) => products.find((p) => p.id === id))
      .filter(Boolean) as typeof products);
  } catch {
    return getFeaturedProducts(limit);
  }
}

export async function getRelatedProducts(categoryId: string, productId: string, limit = 4) {
  const products = await prisma.product.findMany({
    where: { categoryId, id: { not: productId } },
    take: limit,
    include: { category: true, reviews: { select: { rating: true } } },
  });
  return serializeProducts(products);
}

export async function searchProducts(query: string, limit = 10) {
  const products = await prisma.product.findMany({
    where: {
      OR: [
        { name: { contains: query, mode: "insensitive" } },
        { description: { contains: query, mode: "insensitive" } },
        { category: { name: { contains: query, mode: "insensitive" } } },
      ],
    },
    take: limit,
    include: { category: true },
  });
  return serializeProducts(products);
}
