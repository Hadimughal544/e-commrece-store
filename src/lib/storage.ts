import { supabaseAdmin, STORAGE_BUCKETS, type StorageBucket } from "./supabase";

export async function uploadImage(
  bucket: StorageBucket,
  file: File,
  path?: string
): Promise<{ url: string; path: string }> {
  const ext = file.name.split(".").pop() ?? "jpg";
  const filePath = path ?? `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const { error } = await supabaseAdmin.storage.from(bucket).upload(filePath, buffer, {
    contentType: file.type,
    upsert: false,
  });

  if (error) throw new Error(error.message);

  const { data } = supabaseAdmin.storage.from(bucket).getPublicUrl(filePath);
  return { url: data.publicUrl, path: filePath };
}

export async function uploadMultipleImages(
  bucket: StorageBucket,
  files: File[]
): Promise<{ url: string; path: string }[]> {
  return Promise.all(files.map((file) => uploadImage(bucket, file)));
}

export async function deleteImage(bucket: StorageBucket, path: string): Promise<void> {
  const { error } = await supabaseAdmin.storage.from(bucket).remove([path]);
  if (error) throw new Error(error.message);
}

export function getPublicUrl(bucket: StorageBucket, path: string): string {
  const { data } = supabaseAdmin.storage.from(bucket).getPublicUrl(path);
  return data.publicUrl;
}

export function extractPathFromUrl(url: string, bucket: StorageBucket): string | null {
  const marker = `/storage/v1/object/public/${bucket}/`;
  const index = url.indexOf(marker);
  if (index === -1) return null;
  return url.slice(index + marker.length);
}
