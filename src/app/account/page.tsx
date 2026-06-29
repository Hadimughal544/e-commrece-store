"use client";

import { useState, useRef } from "react";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import { Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { updateProfileAction, uploadAvatarAction } from "@/actions/auth-actions";

export default function ProfilePage() {
  const { data: session, update } = useSession();
  const [loading, setLoading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleProfileUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const result = await updateProfileAction(formData);
    if (result.success) {
      toast.success("Profile updated");
      await update();
    } else {
      toast.error(result.error ?? "Failed to update profile");
    }
    setLoading(false);
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.set("avatar", file);
    const result = await uploadAvatarAction(formData);
    if (result.success) {
      toast.success("Photo updated");
      await update({ avatar: result.data?.avatar });
    } else {
      toast.error(result.error ?? "Failed to upload photo");
    }
  };

  return (
    <div className="space-y-8">
      <div className="premium-card p-6 sm:p-8">
        <h2 className="text-card-title text-lg mb-6">Profile photo</h2>
        <div className="flex items-center gap-6">
          <div className="relative">
            <Avatar className="h-24 w-24 ring-2 ring-border">
              <AvatarImage src={session?.user?.avatar ?? undefined} />
              <AvatarFallback className="text-2xl bg-accent text-primary">
                {session?.user?.name?.[0] ?? "U"}
              </AvatarFallback>
            </Avatar>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="absolute bottom-0 right-0 rounded-full bg-primary p-2 text-primary-foreground shadow-md"
            >
              <Camera className="h-4 w-4" />
            </button>
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarUpload} />
          </div>
          <div>
            <p className="font-semibold text-lg">{session?.user?.name}</p>
            <p className="text-small text-muted-foreground">{session?.user?.email}</p>
            <p className="text-xs text-muted-foreground mt-1 capitalize">{session?.user?.role?.toLowerCase()}</p>
          </div>
        </div>
      </div>

      <div className="premium-card p-6 sm:p-8">
        <h2 className="text-card-title text-lg mb-6">Personal information</h2>
        <form onSubmit={handleProfileUpdate} className="space-y-5 max-w-md">
          <div className="space-y-2">
            <Label htmlFor="name">Full name</Label>
            <Input id="name" name="name" defaultValue={session?.user?.name ?? ""} required className="h-12 rounded-xl" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" defaultValue={session?.user?.email ?? ""} required className="h-12 rounded-xl" />
          </div>
          <Button type="submit" className="btn-premium h-11 px-8" disabled={loading}>
            {loading ? "Saving..." : "Save changes"}
          </Button>
        </form>
      </div>
    </div>
  );
}
