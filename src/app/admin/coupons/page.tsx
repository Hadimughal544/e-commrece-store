import { prisma } from "@/lib/prisma";
import { CouponManager } from "@/components/admin/coupon-manager";

export default async function AdminCouponsPage() {
  const coupons = await prisma.coupon.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Coupons</h1>
      <CouponManager coupons={coupons.map((c) => ({
        ...c,
        discount: Number(c.discount),
      }))} />
    </div>
  );
}
