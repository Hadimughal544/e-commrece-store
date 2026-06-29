"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { toast } from "sonner";
import { FadeIn } from "@/components/motion";
import { Container } from "@/components/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { loginAction } from "@/actions/auth-actions";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const result = await loginAction(formData);
    if (result.success) {
      toast.success("Welcome back");
      router.push("/");
      router.refresh();
    } else {
      toast.error(result.error ?? "Login failed");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center bg-surface">
      <Container className="py-16 w-full">
        <FadeIn className="max-w-md mx-auto">
          <div className="text-center mb-10">
            <Link href="/" className="text-2xl font-bold tracking-[-0.04em]">STORE</Link>
            <h1 className="text-section-title mt-8">Sign in</h1>
            <p className="text-muted-foreground mt-2">Welcome back to your account</p>
          </div>
          <div className="premium-card p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" required className="h-12 rounded-xl" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <Label htmlFor="password">Password</Label>
                  <Link href="/forgot-password" className="text-small text-primary hover:underline">Forgot?</Link>
                </div>
                <Input id="password" name="password" type="password" required className="h-12 rounded-xl" />
              </div>
              <Button type="submit" className="btn-premium w-full h-12" disabled={loading}>
                {loading ? "Signing in..." : "Sign in"}
              </Button>
            </form>
            <div className="relative my-8">
              <Separator />
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-card px-3 text-xs text-muted-foreground">OR</span>
            </div>
            <Button variant="outline" className="w-full h-12 rounded-full font-semibold" onClick={() => signIn("google", { callbackUrl: "/" })}>
              Continue with Google
            </Button>
          </div>
          <p className="text-center text-small text-muted-foreground mt-8">
            New here? <Link href="/register" className="text-primary font-semibold hover:underline">Create account</Link>
          </p>
        </FadeIn>
      </Container>
    </div>
  );
}
