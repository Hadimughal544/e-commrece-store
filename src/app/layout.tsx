import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import { SessionProvider } from "next-auth/react";
import { ThemeProvider } from "@/components/providers";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "STORE — Curated Thrift Fashion",
    template: "%s | STORE",
  },
  description:
    "Premium curated thrift fashion. Sustainable style with luxury aesthetics — one-of-a-kind pieces for the modern wardrobe.",
  keywords: ["thrift fashion", "vintage clothing", "sustainable fashion", "curated fashion"],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "STORE",
    title: "STORE — Curated Thrift Fashion",
    description: "Premium curated thrift fashion for the modern wardrobe.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${geistMono.variable} h-full`}>
      <body className="min-h-full flex flex-col font-sans">
        <SessionProvider>
          <ThemeProvider>
            {children}
            <Toaster richColors position="top-right" />
          </ThemeProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
