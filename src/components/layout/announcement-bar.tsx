import Link from "next/link";
import { Truck } from "lucide-react";
import { FREE_SHIPPING_LABEL } from "@/lib/constants/pakistan";

export function AnnouncementBar() {
  return (
    <div className="bg-primary text-primary-foreground text-center text-xs sm:text-sm py-2.5 px-4">
      <p className="flex items-center justify-center gap-2 flex-wrap">
        <Truck className="h-3.5 w-3.5 shrink-0" />
        <span>Free shipping on orders over {FREE_SHIPPING_LABEL} —</span>
        <Link href="/products" className="underline underline-offset-2 font-semibold hover:opacity-90">
          Shop now
        </Link>
      </p>
    </div>
  );
}
