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
import { updateUserRoleAction } from "@/actions/admin-actions";

export function UserRoleManager({
  userId,
  currentRole,
}: {
  userId: string;
  currentRole: string;
}) {
  const [loading, setLoading] = useState(false);

  const handleChange = async (role: string) => {
    setLoading(true);
    const result = await updateUserRoleAction(userId, role as "ADMIN" | "CUSTOMER");
    if (result.success) {
      toast.success("Role updated");
      window.location.reload();
    } else {
      toast.error(result.error ?? "Failed to update role");
    }
    setLoading(false);
  };

  return (
    <Select defaultValue={currentRole} onValueChange={(v) => v && handleChange(v)} disabled={loading}>
      <SelectTrigger className="w-32">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="CUSTOMER">Customer</SelectItem>
        <SelectItem value="ADMIN">Admin</SelectItem>
      </SelectContent>
    </Select>
  );
}
