import { getDashboardStats, getDashboardAnalytics } from "@/services/order-service";
import { DashboardCharts } from "@/components/admin/dashboard-charts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Package, ShoppingCart, Users } from "lucide-react";
import { formatPrice } from "@/utils";

export default async function AdminDashboardPage() {
  const [stats, analytics] = await Promise.all([
    getDashboardStats(),
    getDashboardAnalytics(),
  ]);

  const cards = [
    { title: "Total Sales", value: formatPrice(stats.totalSales), icon: DollarSign },
    { title: "Orders", value: stats.ordersCount.toString(), icon: ShoppingCart },
    { title: "Products", value: stats.productsCount.toString(), icon: Package },
    { title: "Customers", value: stats.usersCount.toString(), icon: Users },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Card key={card.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {card.title}
              </CardTitle>
              <card.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{card.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>
      <DashboardCharts analytics={analytics} />
    </div>
  );
}
