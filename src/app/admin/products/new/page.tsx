import { prisma } from "@/lib/prisma";
import { ProductForm } from "@/components/admin/product-form";
import { createProductAction } from "@/actions/admin-actions";

export default async function NewProductPage() {
  const categories = await prisma.category.findMany({ orderBy: { name: "asc" } });

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Add Product</h1>
      <ProductForm categories={categories} action={createProductAction} />
    </div>
  );
}
