import { getAllOrders } from "@/services/order-service";
import { OrderStatusManager } from "@/components/admin/order-status-manager";
import {
  OrderDetailsDialog,
  type AdminOrderDetails,
} from "@/components/admin/order-details-dialog";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatPrice } from "@/utils";
import { format } from "date-fns";
import type { ShippingAddress } from "@/types";

function serializeOrder(order: Awaited<ReturnType<typeof getAllOrders>>["items"][number]): AdminOrderDetails {
  return {
    id: order.id,
    status: order.status,
    total: Number(order.total),
    discount: order.discount != null ? Number(order.discount) : null,
    couponCode: order.couponCode,
    paymentMethod: order.paymentMethod,
    createdAt: order.createdAt.toISOString(),
    shippingAddress: order.shippingAddress as unknown as ShippingAddress,
    user: order.user,
    items: order.items.map((item) => ({
      id: item.id,
      quantity: item.quantity,
      price: Number(item.price),
      product: item.product,
    })),
  };
}

export default async function AdminOrdersPage() {
  const { items: orders } = await getAllOrders(1, 50);

  const statusColors: Record<string, string> = {
    PENDING: "bg-yellow-100 text-yellow-800",
    PROCESSING: "bg-blue-100 text-blue-800",
    SHIPPED: "bg-purple-100 text-purple-800",
    DELIVERED: "bg-green-100 text-green-800",
    CANCELLED: "bg-red-100 text-red-800",
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Orders</h1>
      <div className="rounded-md border overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Items</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center text-muted-foreground py-10">
                  No orders yet
                </TableCell>
              </TableRow>
            ) : (
              orders.map((order) => {
                const serialized = serializeOrder(order);
                const addr = serialized.shippingAddress;
                return (
                  <TableRow key={order.id}>
                    <TableCell className="font-mono text-sm">
                      #{order.id.slice(-8).toUpperCase()}
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{order.user.name}</p>
                        <p className="text-sm text-muted-foreground">{order.user.email}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {addr.city}, {addr.state}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>{format(new Date(order.createdAt), "MMM d, yyyy")}</TableCell>
                    <TableCell>{order.items.length}</TableCell>
                    <TableCell>{formatPrice(Number(order.total))}</TableCell>
                    <TableCell>
                      <Badge className={statusColors[order.status]}>{order.status}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap items-center gap-2">
                        <OrderDetailsDialog order={serialized} />
                        <OrderStatusManager orderId={order.id} currentStatus={order.status} />
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
