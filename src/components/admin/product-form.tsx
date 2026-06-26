"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createProductAction, uploadImageAction } from "@/actions/admin-actions";
import { slugify } from "@/utils";
import Image from "next/image";
import { X, Upload } from "lucide-react";

interface ProductFormProps {
  categories: { id: string; name: string }[];
  product?: {
    id: string;
    name: string;
    slug: string;
    description: string;
    price: unknown;
    comparePrice: unknown;
    quantity: number;
    categoryId: string;
    featured: boolean;
    images: string[];
  };
  action: (formData: FormData) => Promise<{ success: boolean; error?: string }>;
}

export function ProductForm({ categories, product, action }: ProductFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState<string[]>(product?.images ?? []);
  const [uploading, setUploading] = useState(false);
  const [categoryId, setCategoryId] = useState(product?.categoryId ?? "");

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files?.length) return;
    setUploading(true);
    for (const file of Array.from(files)) {
      const formData = new FormData();
      formData.set("file", file);
      formData.set("bucket", "products");
      const result = await uploadImageAction(formData);
      if (result.success && result.data) {
        setImages((prev) => [...prev, result.data!.url]);
      }
    }
    setUploading(false);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (images.length === 0) {
      toast.error("Please upload at least one image");
      return;
    }
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    formData.set("images", JSON.stringify(images));
    formData.set("categoryId", categoryId);
    const result = await action(formData);
    if (result.success) {
      toast.success(product ? "Product updated!" : "Product created!");
      router.push("/admin/products");
    } else {
      toast.error(result.error ?? "Failed to save product");
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      <Card>
        <CardHeader><CardTitle>Product Images</CardTitle></CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3 mb-4">
            {images.map((img, i) => (
              <div key={i} className="relative h-24 w-24 rounded-md overflow-hidden bg-muted">
                <Image src={img} alt="" fill className="object-cover" sizes="96px" />
                <button
                  type="button"
                  onClick={() => setImages(images.filter((_, idx) => idx !== i))}
                  className="absolute top-1 right-1 rounded-full bg-destructive p-0.5 text-white"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
          <Label htmlFor="images" className="cursor-pointer">
            <div className="flex items-center gap-2 rounded-md border border-dashed p-4 hover:bg-muted/50 transition-colors">
              <Upload className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                {uploading ? "Uploading..." : "Click to upload images"}
              </span>
            </div>
            <input id="images" type="file" accept="image/*" multiple className="hidden" onChange={handleImageUpload} />
          </Label>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Product Details</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="name">Name</Label>
            <Input id="name" name="name" defaultValue={product?.name} required
              onChange={(e) => {
                if (!product) {
                  const slugInput = document.getElementById("slug") as HTMLInputElement;
                  if (slugInput) slugInput.value = slugify(e.target.value);
                }
              }}
            />
          </div>
          <div>
            <Label htmlFor="slug">Slug</Label>
            <Input id="slug" name="slug" defaultValue={product?.slug} required />
          </div>
          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" name="description" defaultValue={product?.description} required rows={4} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="price">Price</Label>
              <Input id="price" name="price" type="number" step="0.01" defaultValue={product ? Number(product.price) : ""} required />
            </div>
            <div>
              <Label htmlFor="comparePrice">Compare Price</Label>
              <Input id="comparePrice" name="comparePrice" type="number" step="0.01" defaultValue={product?.comparePrice ? Number(product.comparePrice) : ""} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="quantity">Stock Quantity</Label>
              <Input id="quantity" name="quantity" type="number" defaultValue={product?.quantity ?? 0} required />
            </div>
            <div>
              <Label htmlFor="categoryId">Category</Label>
              <Select value={categoryId} onValueChange={(v) => v && setCategoryId(v)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="featured" name="featured" value="true" defaultChecked={product?.featured} />
            <Label htmlFor="featured">Featured Product</Label>
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-3">
        <Button type="submit" disabled={loading}>
          {loading ? "Saving..." : product ? "Update Product" : "Create Product"}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button>
      </div>
    </form>
  );
}
