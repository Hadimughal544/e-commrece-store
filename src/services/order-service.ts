import { prisma } from "@/lib/prisma";
import type { DashboardStats, DashboardAnalytics, RevenueDataPoint, StatusCount } from "@/types";
import { OrderStatus } from "@/generated/prisma/client";
import { subDays, format, startOfDay } from "date-fns";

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

export async function getDashboardAnalytics(): Promise<DashboardAnalytics> {
  const thirtyDaysAgo = startOfDay(subDays(new Date(), 29));

  const [recentOrders, statusGroups] = await Promise.all([
    prisma.order.findMany({
      where: {
        createdAt: { gte: thirtyDaysAgo },
        status: { not: OrderStatus.CANCELLED },
      },
      select: { total: true, createdAt: true },
      orderBy: { createdAt: "asc" },
    }),
    prisma.order.groupBy({
      by: ["status"],
      _count: { status: true },
    }),
  ]);

  const dayMap = new Map<string, { revenue: number; orders: number }>();

  for (let i = 0; i < 30; i++) {
    const day = format(startOfDay(subDays(new Date(), 29 - i)), "yyyy-MM-dd");
    dayMap.set(day, { revenue: 0, orders: 0 });
  }

  for (const order of recentOrders) {
    const day = format(startOfDay(order.createdAt), "yyyy-MM-dd");
    const entry = dayMap.get(day);
    if (entry) {
      entry.revenue += Number(order.total);
      entry.orders += 1;
    }
  }

  const revenueByDay: RevenueDataPoint[] = Array.from(dayMap.entries()).map(
    ([date, { revenue, orders }]) => ({
      date: format(new Date(date), "MMM d"),
      revenue,
      orders,
    })
  );

  const ordersByStatus: StatusCount[] = statusGroups.map((g) => ({
    status: g.status,
    count: g._count.status,
  }));

  return { revenueByDay, ordersByStatus };
}

export async function getAllOrders(page = 1, limit = 20) {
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
