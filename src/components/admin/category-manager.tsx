"use client";

import { useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  createCategoryAction,
  updateCategoryAction,
  deleteCategoryAction,
  uploadImageAction,
} from "@/actions/admin-actions";
import { slugify } from "@/utils";

interface Category {
  id: string;
  name: string;
  slug: string;
  image: string | null;
  _count: { products: number };
}

export function CategoryManager({ categories }: { categories: Category[] }) {
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    if (image) formData.set("image", image);

    const result = editing
      ? await updateCategoryAction(editing.id, formData)
      : await createCategoryAction(formData);

    if (result.success) {
      toast.success(editing ? "Category updated!" : "Category created!");
      setOpen(false);
      setEditing(null);
      setImage(null);
      window.location.reload();
    } else {
      toast.error(result.error ?? "Failed to save category");
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this category?")) return;
    const result = await deleteCategoryAction(id);
    if (result.success) {
      toast.success("Category deleted");
      window.location.reload();
    } else {
      toast.error(result.error ?? "Failed to delete");
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.set("file", file);
    formData.set("bucket", "categories");
    const result = await uploadImageAction(formData);
    if (result.success && result.data) setImage(result.data.url);
  };

  const openEdit = (cat: Category) => {
    setEditing(cat);
    setImage(cat.image);
    setOpen(true);
  };

  const openNew = () => {
    setEditing(null);
    setImage(null);
    setOpen(true);
  };

  return (
    <div>
      <Dialog open={open} onOpenChange={setOpen}>
        <Button onClick={openNew} className="mb-6">
          <Plus className="mr-2 h-4 w-4" /> Add Category
        </Button>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Category" : "Add Category"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" defaultValue={editing?.name} required
                onChange={(e) => {
                  if (!editing) {
                    const slugInput = document.getElementById("cat-slug") as HTMLInputElement;
                    if (slugInput) slugInput.value = slugify(e.target.value);
                  }
                }}
              />
            </div>
            <div>
              <Label htmlFor="cat-slug">Slug</Label>
              <Input id="cat-slug" name="slug" defaultValue={editing?.slug} required />
            </div>
            <div>
              <Label>Image</Label>
              {image && (
                <div className="relative h-24 w-24 rounded-md overflow-hidden mb-2">
                  <Image src={image} alt="" fill className="object-cover" sizes="96px" />
                </div>
              )}
              <Input type="file" accept="image/*" onChange={handleImageUpload} />
            </div>
            <Button type="submit" disabled={loading}>
              {loading ? "Saving..." : editing ? "Update" : "Create"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => (
          <Card key={cat.id}>
            <CardContent className="p-4">
              <div className="relative aspect-video rounded-md overflow-hidden bg-muted mb-3">
                {cat.image ? (
                  <Image src={cat.image} alt={cat.name} fill className="object-cover" sizes="300px" />
                ) : (
                  <div className="flex items-center justify-center h-full text-muted-foreground">No image</div>
                )}
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">{cat.name}</h3>
                  <p className="text-sm text-muted-foreground">{cat._count.products} products</p>
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" onClick={() => openEdit(cat)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => handleDelete(cat.id)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
