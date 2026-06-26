import "dotenv/config";
import { Pool } from "pg";
import { getPoolConfig } from "../src/lib/db-pool";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";
import bcrypt from "bcryptjs";

const pool = new Pool(getPoolConfig());
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Seeding database...");

  const adminPassword = await bcrypt.hash(
    process.env.ADMIN_PASSWORD ?? "admin123",
    12
  );

  const admin = await prisma.user.upsert({
    where: { email: process.env.ADMIN_EMAIL ?? "admin@store.com" },
    update: {},
    create: {
      name: "Admin",
      email: process.env.ADMIN_EMAIL ?? "admin@store.com",
      password: adminPassword,
      role: "ADMIN",
      emailVerified: new Date(),
    },
  });

  await prisma.cart.upsert({
    where: { userId: admin.id },
    update: {},
    create: { userId: admin.id },
  });

  await prisma.wishlist.upsert({
    where: { userId: admin.id },
    update: {},
    create: { userId: admin.id },
  });

  const categories = await Promise.all(
    [
      { name: "Electronics", slug: "electronics", image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400" },
      { name: "Clothing", slug: "clothing", image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400" },
      { name: "Home & Garden", slug: "home-garden", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400" },
      { name: "Sports", slug: "sports", image: "https://images.unsplash.com/photo-1461896836934-ffe607ba7951?w=400" },
      { name: "Books", slug: "books", image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400" },
    ].map((cat) =>
      prisma.category.upsert({
        where: { slug: cat.slug },
        update: {},
        create: cat,
      })
    )
  );

  const products = [
    {
      name: "Wireless Bluetooth Headphones",
      slug: "wireless-bluetooth-headphones",
      description: "Premium wireless headphones with active noise cancellation, 30-hour battery life, and crystal-clear audio quality. Perfect for music lovers and professionals.",
      price: 149.99,
      comparePrice: 199.99,
      quantity: 50,
      images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"],
      categoryId: categories[0].id,
      featured: true,
    },
    {
      name: "Smart Watch Pro",
      slug: "smart-watch-pro",
      description: "Advanced smartwatch with health monitoring, GPS tracking, and 7-day battery life. Stay connected and track your fitness goals.",
      price: 299.99,
      comparePrice: 349.99,
      quantity: 30,
      images: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"],
      categoryId: categories[0].id,
      featured: true,
    },
    {
      name: "Classic Cotton T-Shirt",
      slug: "classic-cotton-tshirt",
      description: "Comfortable 100% organic cotton t-shirt. Available in multiple colors. Perfect for everyday wear.",
      price: 29.99,
      comparePrice: 39.99,
      quantity: 100,
      images: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"],
      categoryId: categories[1].id,
      featured: false,
    },
    {
      name: "Denim Jacket",
      slug: "denim-jacket",
      description: "Stylish denim jacket with a modern fit. A timeless wardrobe essential for any season.",
      price: 79.99,
      quantity: 45,
      images: ["https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600"],
      categoryId: categories[1].id,
      featured: true,
    },
    {
      name: "Ceramic Plant Pot Set",
      slug: "ceramic-plant-pot-set",
      description: "Beautiful set of 3 ceramic plant pots in varying sizes. Perfect for indoor plants and home decoration.",
      price: 34.99,
      quantity: 60,
      images: ["https://images.unsplash.com/photo-1485955900006-10f4d024d117?w=600"],
      categoryId: categories[2].id,
      featured: false,
    },
    {
      name: "Yoga Mat Premium",
      slug: "yoga-mat-premium",
      description: "Extra thick non-slip yoga mat with carrying strap. Eco-friendly materials for your daily practice.",
      price: 49.99,
      comparePrice: 59.99,
      quantity: 75,
      images: ["https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600"],
      categoryId: categories[3].id,
      featured: true,
    },
    {
      name: "Running Shoes Elite",
      slug: "running-shoes-elite",
      description: "Lightweight running shoes with responsive cushioning and breathable mesh upper. Built for performance.",
      price: 129.99,
      quantity: 40,
      images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"],
      categoryId: categories[3].id,
      featured: false,
    },
    {
      name: "The Art of Programming",
      slug: "the-art-of-programming",
      description: "Comprehensive guide to modern software development. Covers best practices, design patterns, and real-world examples.",
      price: 39.99,
      quantity: 80,
      images: ["https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600"],
      categoryId: categories[4].id,
      featured: false,
    },
    {
      name: "Portable Bluetooth Speaker",
      slug: "portable-bluetooth-speaker",
      description: "Waterproof portable speaker with 360-degree sound and 12-hour playtime. Perfect for outdoor adventures.",
      price: 69.99,
      comparePrice: 89.99,
      quantity: 55,
      images: ["https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600"],
      categoryId: categories[0].id,
      featured: true,
    },
    {
      name: "Minimalist Desk Lamp",
      slug: "minimalist-desk-lamp",
      description: "Adjustable LED desk lamp with touch controls and multiple brightness levels. Sleek modern design.",
      price: 44.99,
      quantity: 35,
      images: ["https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600"],
      categoryId: categories[2].id,
      featured: false,
    },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: product,
    });
  }

  await prisma.coupon.upsert({
    where: { code: "WELCOME10" },
    update: {},
    create: {
      code: "WELCOME10",
      discount: 10,
      discountType: "PERCENTAGE",
      expirationDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
      active: true,
    },
  });

  await prisma.coupon.upsert({
    where: { code: "SAVE20" },
    update: {},
    create: {
      code: "SAVE20",
      discount: 20,
      discountType: "FIXED",
      expirationDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
      active: true,
    },
  });

  console.log("Seed completed!");
  console.log(`Admin: ${admin.email} / ${process.env.ADMIN_PASSWORD ?? "admin123"}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
