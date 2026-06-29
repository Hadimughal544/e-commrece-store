"use client";

import Image from "next/image";
import { format } from "date-fns";
import { Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { formatPrice, cloudinaryUrl } from "@/utils";
import type { ShippingAddress } from "@/types";

export interface AdminOrderItem {
  id: string;
  quantity: number;
  price: number;
  product: {
    name: string;
    images: string[];
  };
}

export interface AdminOrderDetails {
  id: string;
  status: string;
  total: number;
  discount: number | null;
  couponCode: string | null;
  paymentMethod: string;
  createdAt: string;
  shippingAddress: ShippingAddress;
  user: { name: string | null; email: string };
  items: AdminOrderItem[];
}

const statusColors: Record<string, string> = {
  PENDING: "bg-yellow-100 text-yellow-800",
  PROCESSING: "bg-blue-100 text-blue-800",
  SHIPPED: "bg-purple-100 text-purple-800",
  DELIVERED: "bg-green-100 text-green-800",
  CANCELLED: "bg-red-100 text-red-800",
};

export function OrderDetailsDialog({ order }: { order: AdminOrderDetails }) {
  const addr = order.shippingAddress;
  const subtotal =
    order.items.reduce((sum, i) => sum + i.price * i.quantity, 0) +
    (order.discount ?? 0);

  return (
    <Dialog>
      <DialogTrigger
        render={<Button variant="outline" size="sm" className="gap-1.5" />}
      >
        <Eye className="h-3.5 w-3.5" />
        Details
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex flex-wrap items-center gap-2">
            Order #{order.id.slice(-8).toUpperCase()}
            <Badge className={statusColors[order.status]}>{order.status}</Badge>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 text-sm">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <p className="font-medium text-muted-foreground mb-1">Customer</p>
              <p className="font-semibold">{order.user.name ?? "—"}</p>
              <p className="text-muted-foreground">{order.user.email}</p>
            </div>
            <div>
              <p className="font-medium text-muted-foreground mb-1">Order info</p>
              <p>Placed: {format(new Date(order.createdAt), "PPP p")}</p>
              <p>Payment: {order.paymentMethod}</p>
              {order.couponCode && <p>Coupon: {order.couponCode}</p>}
            </div>
          </div>

          <div>
            <p className="font-medium text-muted-foreground mb-2">Shipping address</p>
            <div className="rounded-lg border p-4 bg-muted/30 space-y-0.5">
              <p className="font-semibold">{addr.fullName}</p>
              <p>{addr.address}</p>
              <p>
                {addr.city}, {addr.state} {addr.zipCode}
              </p>
              <p>{addr.country}</p>
              <p className="pt-1">Phone: {addr.phone}</p>
            </div>
          </div>

          <div>
            <p className="font-medium text-muted-foreground mb-3">Items</p>
            <div className="space-y-3">
              {order.items.map((item) => (
                <div key={item.id} className="flex gap-3 items-center">
                  <div className="relative h-14 w-14 rounded-md overflow-hidden bg-muted shrink-0">
                    {item.product.images[0] ? (
                      <Image
                        src={cloudinaryUrl(item.product.images[0], "w_112,h_112,c_fill,q_auto,f_auto")}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                      />
                    ) : null}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{item.product.name}</p>
                    <p className="text-muted-foreground">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-semibold shrink-0">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          <div className="space-y-1.5">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            {order.discount != null && order.discount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Discount</span>
                <span>-{formatPrice(order.discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-lg font-bold pt-1">
              <span>Total</span>
              <span>{formatPrice(order.total)}</span>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
