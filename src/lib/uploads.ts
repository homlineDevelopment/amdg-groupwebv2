/** Upload rules shared by the upload route and the admin MediaInput component. */

export const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif"];
/** Kept under Vercel's 4.5 MB request limit. */
export const IMAGE_MAX_BYTES = 4 * 1024 * 1024;
export const IMAGE_RULES_LABEL = "JPG, PNG, WebP, AVIF or GIF, up to 4 MB";

export const EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
  "image/gif": "gif",
};

/** Admin preview URL: new uploads aren't public until the next deploy, so preview them through the admin. */
export function previewSrc(url: string): string {
  const m = /^\/uploads\/([\w.-]+)$/.exec(url);
  return m ? `/api/admin/media/${m[1]}` : url;
}
