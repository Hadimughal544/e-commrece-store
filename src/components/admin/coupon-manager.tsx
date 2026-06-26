"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  createCouponAction,
  updateCouponAction,
  deleteCouponAction,
} from "@/actions/admin-actions";
import { format } from "date-fns";

interface Coupon {
  id: string;
  code: string;
  discount: number;
  discountType: string;
  expirationDate: Date;
  active: boolean;
}

export function CouponManager({ coupons }: { coupons: Coupon[] }) {
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Coupon | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const activeCheckbox = e.currentTarget.querySelector("#active") as HTMLInputElement;
    formData.set("active", activeCheckbox?.checked ? "true" : "false");

    const result = editing
      ? await updateCouponAction(editing.id, formData)
      : await createCouponAction(formData);

    if (result.success) {
      toast.success(editing ? "Coupon updated!" : "Coupon created!");
      setOpen(false);
      setEditing(null);
      window.location.reload();
    } else {
      toast.error(result.error ?? "Failed to save coupon");
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this coupon?")) return;
    const result = await deleteCouponAction(id);
    if (result.success) {
      toast.success("Coupon deleted");
      window.location.reload();
    } else {
      toast.error(result.error ?? "Failed to delete");
    }
  };

  return (
    <div>
      <Dialog open={open} onOpenChange={setOpen}>
        <Button onClick={() => { setEditing(null); setOpen(true); }} className="mb-6">
          <Plus className="mr-2 h-4 w-4" /> Add Coupon
        </Button>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Coupon" : "Add Coupon"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="code">Code</Label>
              <Input id="code" name="code" defaultValue={editing?.code} required className="uppercase" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="discount">Discount</Label>
                <Input id="discount" name="discount" type="number" step="0.01" defaultValue={editing?.discount} required />
              </div>
              <div>
                <Label>Discount Type</Label>
                <Select name="discountType" defaultValue={editing?.discountType ?? "PERCENTAGE"}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PERCENTAGE">Percentage (%)</SelectItem>
                    <SelectItem value="FIXED">Fixed ($)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label htmlFor="expirationDate">Expiration Date</Label>
              <Input
                id="expirationDate"
                name="expirationDate"
                type="date"
                defaultValue={editing ? format(new Date(editing.expirationDate), "yyyy-MM-dd") : ""}
                required
              />
            </div>
            <div className="flex items-center gap-2">
              <Switch id="active" defaultChecked={editing?.active ?? true} />
              <Label htmlFor="active">Active</Label>
            </div>
            <Button type="submit" disabled={loading}>
              {loading ? "Saving..." : editing ? "Update" : "Create"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Code</TableHead>
              <TableHead>Discount</TableHead>
              <TableHead>Expires</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {coupons.map((coupon) => (
              <TableRow key={coupon.id}>
                <TableCell className="font-mono font-medium">{coupon.code}</TableCell>
                <TableCell>
                  {coupon.discountType === "PERCENTAGE" ? `${coupon.discount}%` : `$${coupon.discount}`}
                </TableCell>
                <TableCell>{format(new Date(coupon.expirationDate), "MMM d, yyyy")}</TableCell>
                <TableCell>
                  <Badge variant={coupon.active ? "default" : "secondary"}>
                    {coupon.active ? "Active" : "Inactive"}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" onClick={() => { setEditing(coupon); setOpen(true); }}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(coupon.id)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
