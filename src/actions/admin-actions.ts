"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { productSchema, categorySchema, couponSchema } from "@/schemas";
import { slugify } from "@/utils";
import type { ActionResult } from "@/types";
import { OrderStatus } from "@/generated/prisma/client";

export async function createProductAction(
  formData: FormData
): Promise<ActionResult<{ id: string }>> {
  try {
    const images = JSON.parse(formData.get("images") as string) as string[];

    const parsed = productSchema.safeParse({
      name: formData.get("name"),
      slug: formData.get("slug") || slugify(formData.get("name") as string),
      description: formData.get("description"),
      price: formData.get("price"),
      comparePrice: formData.get("comparePrice") || null,
      quantity: formData.get("quantity"),
      categoryId: formData.get("categoryId"),
      featured: formData.get("featured") === "true",
      images,
    });

    if (!parsed.success) {
      return { success: false, error: parsed.error.issues[0]?.message };
    }

    const product = await prisma.product.create({ data: parsed.data });
    revalidatePath("/admin/products");
    revalidatePath("/products");
    return { success: true, data: { id: product.id } };
  } catch {
    return { success: false, error: "Failed to create product" };
  }
}

export async function updateProductAction(
  id: string,
  formData: FormData
): Promise<ActionResult> {
  try {
    const images = JSON.parse(formData.get("images") as string) as string[];

    const parsed = productSchema.safeParse({
      name: formData.get("name"),
      slug: formData.get("slug"),
      description: formData.get("description"),
      price: formData.get("price"),
      comparePrice: formData.get("comparePrice") || null,
      quantity: formData.get("quantity"),
      categoryId: formData.get("categoryId"),
      featured: formData.get("featured") === "true",
      images,
    });

    if (!parsed.success) {
      return { success: false, error: parsed.error.issues[0]?.message };
    }

    await prisma.product.update({ where: { id }, data: parsed.data });
    revalidatePath("/admin/products");
    revalidatePath("/products");
    return { success: true };
  } catch {
    return { success: false, error: "Failed to update product" };
  }
}

export async function deleteProductAction(id: string): Promise<ActionResult> {
  try {
    await prisma.product.delete({ where: { id } });
    revalidatePath("/admin/products");
    revalidatePath("/products");
    return { success: true };
  } catch {
    return { success: false, error: "Failed to delete product" };
  }
}

export async function createCategoryAction(
  formData: FormData
): Promise<ActionResult<{ id: string }>> {
  try {
    const parsed = categorySchema.safeParse({
      name: formData.get("name"),
      slug: formData.get("slug") || slugify(formData.get("name") as string),
      image: formData.get("image") || null,
    });

    if (!parsed.success) {
      return { success: false, error: parsed.error.issues[0]?.message };
    }

    const category = await prisma.category.create({ data: parsed.data });
    revalidatePath("/admin/categories");
    return { success: true, data: { id: category.id } };
  } catch {
    return { success: false, error: "Failed to create category" };
  }
}

export async function updateCategoryAction(
  id: string,
  formData: FormData
): Promise<ActionResult> {
  try {
    const parsed = categorySchema.safeParse({
      name: formData.get("name"),
      slug: formData.get("slug"),
      image: formData.get("image") || null,
    });

    if (!parsed.success) {
      return { success: false, error: parsed.error.issues[0]?.message };
    }

    await prisma.category.update({ where: { id }, data: parsed.data });
    revalidatePath("/admin/categories");
    return { success: true };
  } catch {
    return { success: false, error: "Failed to update category" };
  }
}

export async function deleteCategoryAction(id: string): Promise<ActionResult> {
  try {
    await prisma.category.delete({ where: { id } });
    revalidatePath("/admin/categories");
    return { success: true };
  } catch {
    return { success: false, error: "Failed to delete category" };
  }
}

export async function updateOrderStatusAction(
  orderId: string,
  status: OrderStatus
): Promise<ActionResult> {
  try {
    await prisma.order.update({ where: { id: orderId }, data: { status } });
    revalidatePath("/admin/orders");
    return { success: true };
  } catch {
    return { success: false, error: "Failed to update order status" };
  }
}

export async function updateUserRoleAction(
  userId: string,
  role: "ADMIN" | "CUSTOMER"
): Promise<ActionResult> {
  try {
    await prisma.user.update({ where: { id: userId }, data: { role } });
    revalidatePath("/admin/users");
    return { success: true };
  } catch {
    return { success: false, error: "Failed to update user role" };
  }
}

export async function createCouponAction(
  formData: FormData
): Promise<ActionResult<{ id: string }>> {
  try {
    const parsed = couponSchema.safeParse({
      code: formData.get("code"),
      discount: formData.get("discount"),
      discountType: formData.get("discountType"),
      expirationDate: formData.get("expirationDate"),
      active: formData.get("active") === "true",
    });

    if (!parsed.success) {
      return { success: false, error: parsed.error.issues[0]?.message };
    }

    const coupon = await prisma.coupon.create({
      data: { ...parsed.data, code: parsed.data.code.toUpperCase() },
    });
    revalidatePath("/admin/coupons");
    return { success: true, data: { id: coupon.id } };
  } catch {
    return { success: false, error: "Failed to create coupon" };
  }
}

export async function updateCouponAction(
  id: string,
  formData: FormData
): Promise<ActionResult> {
  try {
    const parsed = couponSchema.safeParse({
      code: formData.get("code"),
      discount: formData.get("discount"),
      discountType: formData.get("discountType"),
      expirationDate: formData.get("expirationDate"),
      active: formData.get("active") === "true",
    });

    if (!parsed.success) {
      return { success: false, error: parsed.error.issues[0]?.message };
    }

    await prisma.coupon.update({
      where: { id },
      data: { ...parsed.data, code: parsed.data.code.toUpperCase() },
    });
    revalidatePath("/admin/coupons");
    return { success: true };
  } catch {
    return { success: false, error: "Failed to update coupon" };
  }
}

export async function deleteCouponAction(id: string): Promise<ActionResult> {
  try {
    await prisma.coupon.delete({ where: { id } });
    revalidatePath("/admin/coupons");
    return { success: true };
  } catch {
    return { success: false, error: "Failed to delete coupon" };
  }
}

export async function uploadImageAction(
  formData: FormData
): Promise<ActionResult<{ url: string; path: string }>> {
  try {
    const file = formData.get("file") as File;
    const bucket = formData.get("bucket") as "products" | "avatars" | "categories";

    if (!file || !bucket) return { success: false, error: "Missing file or bucket" };

    const { uploadImage } = await import("@/lib/storage");
    const result = await uploadImage(bucket, file);
    return { success: true, data: result };
  } catch {
    return { success: false, error: "Failed to upload image" };
  }
}

export async function deleteImageAction(
  bucket: "products" | "avatars" | "categories",
  path: string
): Promise<ActionResult> {
  try {
    const { deleteImage } = await import("@/lib/storage");
    await deleteImage(bucket, path);
    return { success: true };
  } catch {
    return { success: false, error: "Failed to delete image" };
  }
}
