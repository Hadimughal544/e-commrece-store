import "server-only";
import { v2 as cloudinary } from "cloudinary";
import { extractPublicIdFromUrl } from "./cloudinary-url";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

export { cloudinary, extractPublicIdFromUrl };

export type StorageFolder = "products" | "avatars" | "categories";

export const STORAGE_FOLDERS = {
  products: "products",
  avatars: "avatars",
  categories: "categories",
} as const;
