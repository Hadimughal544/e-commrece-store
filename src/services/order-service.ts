import { prisma } from "@/lib/prisma";
import type { DashboardStats } from "@/types";
import { OrderStatus } from "@/generated/prisma/client";

export async function getDashboardStats(): Promise<DashboardStats> {
  const [orders, productsCount, usersCount] = await Promise.all([
    prisma.order.findMany({
      where: { status: { not: OrderStatus.CANCELLED } },
      select: { total: true },
    }),
    prisma.product.count(),
    prisma.user.count({ where: { role: "CUSTOMER" } }),
  ]);

  const totalSales = orders.reduce((sum, o) => sum + Number(o.total), 0);

  return {
    totalSales,
    ordersCount: orders.length,
    productsCount,
    usersCount,
  };
}

export async function getAllOrders(page = 1, limit = 10) {
  const [items, total] = await Promise.all([
    prisma.order.findMany({
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: "desc" },
      include: {
        user: { select: { name: true, email: true } },
        items: { include: { product: { select: { name: true, images: true } } } },
      },
    }),
    prisma.order.count(),
  ]);

  return { items, total, page, totalPages: Math.ceil(total / limit) };
}

export async function getUserOrders(userId: string, page = 1, limit = 10) {
  const [items, total] = await Promise.all([
    prisma.order.findMany({
      where: { userId },
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: "desc" },
      include: {
        items: { include: { product: { select: { name: true, images: true, slug: true } } } },
      },
    }),
    prisma.order.count({ where: { userId } }),
  ]);

  return { items, total, page, totalPages: Math.ceil(total / limit) };
}

export async function updateOrderStatus(orderId: string, status: OrderStatus) {
  return prisma.order.update({
    where: { id: orderId },
    data: { status },
  });
}
