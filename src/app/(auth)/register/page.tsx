"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { FadeIn } from "@/components/motion";
import { Container } from "@/components/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { registerAction } from "@/actions/auth-actions";

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const result = await registerAction(formData);
    if (result.success) {
      toast.success(result.data?.message ?? "Account created");
      router.push("/login");
    } else {
      toast.error(result.error ?? "Registration failed");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center bg-surface">
      <Container className="py-16 w-full">
        <FadeIn className="max-w-md mx-auto">
          <div className="text-center mb-10">
            <Link href="/" className="text-2xl font-bold tracking-[-0.04em]">STORE</Link>
            <h1 className="text-section-title mt-8">Create account</h1>
            <p className="text-muted-foreground mt-2">Join our community of conscious shoppers</p>
          </div>
          <div className="premium-card p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="name">Full name</Label>
                <Input id="name" name="name" required className="h-12 rounded-xl" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" required className="h-12 rounded-xl" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" name="password" type="password" required className="h-12 rounded-xl" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm password</Label>
                <Input id="confirmPassword" name="confirmPassword" type="password" required className="h-12 rounded-xl" />
              </div>
              <Button type="submit" className="btn-premium w-full h-12" disabled={loading}>
                {loading ? "Creating..." : "Create account"}
              </Button>
            </form>
          </div>
          <p className="text-center text-small text-muted-foreground mt-8">
            Already have an account? <Link href="/login" className="text-primary font-semibold hover:underline">Sign in</Link>
          </p>
        </FadeIn>
      </Container>
    </div>
  );
}
