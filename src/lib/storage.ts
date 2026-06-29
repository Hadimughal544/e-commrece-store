import "server-only";
import { cloudinary, extractPublicIdFromUrl, type StorageFolder } from "./cloudinary";

export type { StorageFolder };
export { STORAGE_FOLDERS } from "./cloudinary";

export async function uploadImage(
  folder: StorageFolder,
  file: File,
  path?: string
): Promise<{ url: string; path: string }> {
  const buffer = Buffer.from(await file.arrayBuffer());
  const publicId = path ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;

  const result = await new Promise<{ secure_url: string; public_id: string }>(
    (resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            folder: `store/${folder}`,
            public_id: publicId,
            resource_type: "image",
            overwrite: false,
          },
          (error, uploadResult) => {
            if (error || !uploadResult) {
              reject(error ?? new Error("Upload failed"));
              return;
            }
            resolve({
              secure_url: uploadResult.secure_url,
              public_id: uploadResult.public_id,
            });
          }
        )
        .end(buffer);
    }
  );

  return { url: result.secure_url, path: result.public_id };
}

export async function uploadMultipleImages(
  folder: StorageFolder,
  files: File[]
): Promise<{ url: string; path: string }[]> {
  return Promise.all(files.map((file) => uploadImage(folder, file)));
}

export async function deleteImage(_folder: StorageFolder, publicId: string): Promise<void> {
  await cloudinary.uploader.destroy(publicId, { resource_type: "image" });
}

export function getPublicUrl(_folder: StorageFolder, publicId: string): string {
  return cloudinary.url(publicId, { secure: true });
}

export function extractPathFromUrl(url: string, _folder?: StorageFolder): string | null {
  return extractPublicIdFromUrl(url);
}
