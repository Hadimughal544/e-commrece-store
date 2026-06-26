"use server";

import bcrypt from "bcryptjs";
import { randomBytes } from "crypto";
import { signIn } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { sendEmail, verificationEmailHtml, resetPasswordEmailHtml } from "@/lib/email";
import {
  registerSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  profileSchema,
} from "@/schemas";
import type { ActionResult } from "@/types";
import { AuthError } from "next-auth";

export async function registerAction(
  formData: FormData
): Promise<ActionResult<{ message: string }>> {
  try {
    const parsed = registerSchema.safeParse({
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("password"),
      confirmPassword: formData.get("confirmPassword"),
    });

    if (!parsed.success) {
      return { success: false, error: parsed.error.issues[0]?.message };
    }

    const { name, email, password } = parsed.data;

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return { success: false, error: "Email already registered" };
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const user = await prisma.user.create({
      data: { name, email, password: hashedPassword },
    });

    const token = randomBytes(32).toString("hex");
    const expires = new Date(Date.now() + 24 * 60 * 60 * 1000);

    await prisma.verificationToken.create({
      data: { identifier: email, token, expires },
    });

    const verifyUrl = `${process.env.NEXTAUTH_URL}/verify-email?token=${token}`;
    await sendEmail({
      to: email,
      subject: "Verify your email",
      html: verificationEmailHtml(name, verifyUrl),
    });

    await prisma.cart.create({ data: { userId: user.id } });
    await prisma.wishlist.create({ data: { userId: user.id } });

    return {
      success: true,
      data: { message: "Registration successful. Please check your email to verify your account." },
    };
  } catch {
    return { success: false, error: "Registration failed" };
  }
}

export async function loginAction(
  formData: FormData
): Promise<ActionResult> {
  try {
    await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirect: false,
    });
    return { success: true };
  } catch (error) {
    if (error instanceof AuthError) {
      if (error.cause?.err?.message === "EMAIL_NOT_VERIFIED") {
        return { success: false, error: "Please verify your email before signing in" };
      }
      return { success: false, error: "Invalid email or password" };
    }
    throw error;
  }
}

export async function verifyEmailAction(token: string): Promise<ActionResult> {
  try {
    const verification = await prisma.verificationToken.findUnique({
      where: { token },
    });

    if (!verification || verification.expires < new Date()) {
      return { success: false, error: "Invalid or expired verification link" };
    }

    await prisma.user.update({
      where: { email: verification.identifier },
      data: { emailVerified: new Date() },
    });

    await prisma.verificationToken.delete({ where: { token } });

    return { success: true };
  } catch {
    return { success: false, error: "Verification failed" };
  }
}

export async function forgotPasswordAction(
  formData: FormData
): Promise<ActionResult<{ message: string }>> {
  try {
    const parsed = forgotPasswordSchema.safeParse({
      email: formData.get("email"),
    });

    if (!parsed.success) {
      return { success: false, error: parsed.error.issues[0]?.message };
    }

    const user = await prisma.user.findUnique({
      where: { email: parsed.data.email },
    });

    if (!user) {
      return {
        success: true,
        data: { message: "If an account exists, a reset link has been sent." },
      };
    }

    const token = randomBytes(32).toString("hex");
    const expires = new Date(Date.now() + 60 * 60 * 1000);

    await prisma.passwordResetToken.deleteMany({ where: { userId: user.id } });
    await prisma.passwordResetToken.create({
      data: { token, userId: user.id, expires },
    });

    const resetUrl = `${process.env.NEXTAUTH_URL}/reset-password?token=${token}`;
    await sendEmail({
      to: user.email,
      subject: "Reset your password",
      html: resetPasswordEmailHtml(user.name ?? "User", resetUrl),
    });

    return {
      success: true,
      data: { message: "If an account exists, a reset link has been sent." },
    };
  } catch {
    return { success: false, error: "Failed to send reset email" };
  }
}

export async function resetPasswordAction(
  token: string,
  formData: FormData
): Promise<ActionResult> {
  try {
    const parsed = resetPasswordSchema.safeParse({
      password: formData.get("password"),
      confirmPassword: formData.get("confirmPassword"),
    });

    if (!parsed.success) {
      return { success: false, error: parsed.error.issues[0]?.message };
    }

    const resetToken = await prisma.passwordResetToken.findUnique({
      where: { token },
      include: { user: true },
    });

    if (!resetToken || resetToken.expires < new Date()) {
      return { success: false, error: "Invalid or expired reset link" };
    }

    const hashedPassword = await bcrypt.hash(parsed.data.password, 12);

    await prisma.user.update({
      where: { id: resetToken.userId },
      data: { password: hashedPassword },
    });

    await prisma.passwordResetToken.delete({ where: { token } });

    return { success: true };
  } catch {
    return { success: false, error: "Password reset failed" };
  }
}

export async function updateProfileAction(
  formData: FormData
): Promise<ActionResult> {
  try {
    const { auth } = await import("@/lib/auth");
    const session = await auth();
    if (!session?.user?.id) return { success: false, error: "Unauthorized" };

    const parsed = profileSchema.safeParse({
      name: formData.get("name"),
      email: formData.get("email"),
    });

    if (!parsed.success) {
      return { success: false, error: parsed.error.issues[0]?.message };
    }

    await prisma.user.update({
      where: { id: session.user.id },
      data: parsed.data,
    });

    return { success: true };
  } catch {
    return { success: false, error: "Failed to update profile" };
  }
}

export async function uploadAvatarAction(
  formData: FormData
): Promise<ActionResult<{ avatar: string }>> {
  try {
    const { auth } = await import("@/lib/auth");
    const session = await auth();
    if (!session?.user?.id) return { success: false, error: "Unauthorized" };

    const file = formData.get("avatar") as File;
    if (!file) return { success: false, error: "No file provided" };

    const { uploadImage } = await import("@/lib/storage");
    const { url } = await uploadImage("avatars", file);

    await prisma.user.update({
      where: { id: session.user.id },
      data: { avatar: url },
    });

    return { success: true, data: { avatar: url } };
  } catch {
    return { success: false, error: "Failed to upload avatar" };
  }
}
