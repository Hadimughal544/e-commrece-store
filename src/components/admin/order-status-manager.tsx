"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { updateOrderStatusAction } from "@/actions/admin-actions";

const statuses = ["PENDING", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"] as const;

export function OrderStatusManager({
  orderId,
  currentStatus,
}: {
  orderId: string;
  currentStatus: string;
}) {
  const [loading, setLoading] = useState(false);

  const handleChange = async (status: string) => {
    setLoading(true);
    const result = await updateOrderStatusAction(orderId, status as typeof statuses[number]);
    if (result.success) {
      toast.success("Order status updated");
      window.location.reload();
    } else {
      toast.error(result.error ?? "Failed to update status");
    }
    setLoading(false);
  };

  return (
    <Select defaultValue={currentStatus} onValueChange={(v) => v && handleChange(v)} disabled={loading}>
      <SelectTrigger className="w-36">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {statuses.map((s) => (
          <SelectItem key={s} value={s}>{s}</SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
