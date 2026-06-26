"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { checkoutSchema } from "@/schemas";
import { validateCoupon, calculateDiscount } from "@/services/category-service";
import type { ActionResult } from "@/types";
import { OrderStatus } from "@/generated/prisma/client";

export async function createOrderAction(
  formData: FormData
): Promise<ActionResult<{ orderId: string }>> {
  try {
    const session = await auth();
    if (!session?.user?.id) return { success: false, error: "Please sign in to checkout" };

    const items = JSON.parse(formData.get("items") as string) as {
      productId: string;
      quantity: number;
      price: number;
    }[];

    if (!items.length) return { success: false, error: "Cart is empty" };

    const shippingAddress = {
      fullName: formData.get("fullName"),
      address: formData.get("address"),
      city: formData.get("city"),
      state: formData.get("state"),
      zipCode: formData.get("zipCode"),
      country: formData.get("country"),
      phone: formData.get("phone"),
    };

    const parsed = checkoutSchema.safeParse({
      shippingAddress,
      couponCode: formData.get("couponCode") || undefined,
      paymentMethod: "COD",
    });

    if (!parsed.success) {
      return { success: false, error: parsed.error.issues[0]?.message };
    }

    let subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    let discount = 0;
    let couponCode: string | undefined;

    if (parsed.data.couponCode) {
      const coupon = await validateCoupon(parsed.data.couponCode);
      if (coupon) {
        discount = calculateDiscount(subtotal, Number(coupon.discount), coupon.discountType);
        couponCode = coupon.code;
        subtotal -= discount;
      }
    }

    for (const item of items) {
      const product = await prisma.product.findUnique({ where: { id: item.productId } });
      if (!product || product.quantity < item.quantity) {
        return { success: false, error: `Insufficient stock for ${product?.name ?? "product"}` };
      }
    }

    const order = await prisma.$transaction(async (tx) => {
      const newOrder = await tx.order.create({
        data: {
          userId: session.user.id,
          status: OrderStatus.PENDING,
          total: subtotal,
          shippingAddress: parsed.data.shippingAddress,
          paymentMethod: "Cash on Delivery",
          couponCode,
          discount: discount > 0 ? discount : undefined,
          items: {
            create: items.map((item) => ({
              productId: item.productId,
              quantity: item.quantity,
              price: item.price,
            })),
          },
        },
      });

      for (const item of items) {
        await tx.product.update({
          where: { id: item.productId },
          data: { quantity: { decrement: item.quantity } },
        });
      }

      return newOrder;
    });

    revalidatePath("/account/orders");
    return { success: true, data: { orderId: order.id } };
  } catch {
    return { success: false, error: "Failed to create order" };
  }
}

export async function submitReviewAction(
  productId: string,
  formData: FormData
): Promise<ActionResult> {
  try {
    const session = await auth();
    if (!session?.user?.id) return { success: false, error: "Please sign in to review" };

    const rating = Number(formData.get("rating"));
    const comment = formData.get("comment") as string;

    if (!rating || rating < 1 || rating > 5) {
      return { success: false, error: "Rating must be between 1 and 5" };
    }

    await prisma.review.upsert({
      where: {
        userId_productId: { userId: session.user.id, productId },
      },
      create: { userId: session.user.id, productId, rating, comment },
      update: { rating, comment },
    });

    revalidatePath(`/products`);
    return { success: true };
  } catch {
    return { success: false, error: "Failed to submit review" };
  }
}

export async function validateCouponAction(
  code: string,
  subtotal: number
): Promise<ActionResult<{ discount: number; code: string }>> {
  const coupon = await validateCoupon(code);
  if (!coupon) return { success: false, error: "Invalid or expired coupon" };

  const discount = calculateDiscount(subtotal, Number(coupon.discount), coupon.discountType);
  return { success: true, data: { discount, code: coupon.code } };
}
