"use client";

import { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { verifyEmailAction } from "@/actions/auth-actions";

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");

  useEffect(() => {
    if (!token) {
      setStatus("error");
      return;
    }
    verifyEmailAction(token).then((result) => {
      if (result.success) {
        setStatus("success");
        toast.success("Email verified successfully!");
      } else {
        setStatus("error");
        toast.error(result.error ?? "Verification failed");
      }
    });
  }, [token]);

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="text-center">
        <CardTitle>
          {status === "loading" && "Verifying..."}
          {status === "success" && "Email Verified!"}
          {status === "error" && "Verification Failed"}
        </CardTitle>
        <CardDescription>
          {status === "loading" && "Please wait while we verify your email"}
          {status === "success" && "Your email has been verified. You can now sign in."}
          {status === "error" && "The verification link is invalid or has expired."}
        </CardDescription>
      </CardHeader>
      {status !== "loading" && (
        <CardContent className="text-center">
          <Button asChild>
            <Link href="/login">Go to Login</Link>
          </Button>
        </CardContent>
      )}
    </Card>
  );
}

export default function VerifyEmailPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <Suspense>
        <VerifyEmailContent />
      </Suspense>
    </div>
  );
}
