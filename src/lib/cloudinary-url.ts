/** Client-safe Cloudinary URL helpers (no Node.js SDK). */

export function cloudinaryUrl(
  src: string,
  transforms = "w_800,q_auto,f_auto"
): string {
  if (!src) return src;
  if (src.startsWith("http://") || src.startsWith("https://")) {
    if (src.includes("res.cloudinary.com")) {
      const uploadMarker = "/upload/";
      const idx = src.indexOf(uploadMarker);
      if (idx !== -1) {
        const afterUpload = src.slice(idx + uploadMarker.length);
        const slashIdx = afterUpload.indexOf("/");
        const hasTransforms = slashIdx !== -1 && !afterUpload.startsWith("v");
        let rest = afterUpload;
        if (hasTransforms && !afterUpload.match(/^v\d+\//)) {
          rest = afterUpload.slice(slashIdx + 1);
        } else {
          const versionMatch = afterUpload.match(/^v\d+\//);
          rest = versionMatch ? afterUpload.slice(versionMatch[0].length) : afterUpload;
        }
        const cloudName =
          process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? process.env.CLOUDINARY_CLOUD_NAME;
        if (cloudName) {
          return `https://res.cloudinary.com/${cloudName}/image/upload/${transforms}/${rest}`;
        }
      }
    }
    return src;
  }

  const cloudName =
    process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? process.env.CLOUDINARY_CLOUD_NAME;
  if (!cloudName) return src;
  return `https://res.cloudinary.com/${cloudName}/image/upload/${transforms}/${src}`;
}

export function extractPublicIdFromUrl(url: string): string | null {
  const marker = "/upload/";
  const idx = url.indexOf(marker);
  if (idx === -1) return null;

  let path = url.slice(idx + marker.length);
  path = path.replace(/^v\d+\//, "");
  const transformEnd = path.search(/\/store\//);
  if (transformEnd !== -1) {
    path = path.slice(transformEnd + 1);
  } else if (!path.startsWith("store/")) {
    const parts = path.split("/");
    const storeIdx = parts.indexOf("store");
    if (storeIdx !== -1) {
      path = parts.slice(storeIdx).join("/");
    }
  }

  const dotIdx = path.lastIndexOf(".");
  if (dotIdx !== -1) path = path.slice(0, dotIdx);
  return path || null;
}
