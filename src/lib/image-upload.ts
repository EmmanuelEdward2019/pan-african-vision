// Browser-side image preparation + upload for the admin.
// Large photos are resized (max 2000px) and re-encoded before upload: this keeps
// uploads fast on mobile data and makes blog pages load quicker.

export type UploadedMedia = {
  id: string;
  url: string;
  pathname: string;
  filename: string;
  contentType: string;
  size: number;
  width: number | null;
  height: number | null;
  alt: string;
  createdAt: string;
};

const MAX_DIMENSION = 2000;
const ACCEPTED = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"];
export const ACCEPT_ATTR = ACCEPTED.join(",");

async function canvasToBlob(canvas: HTMLCanvasElement, type: string, quality: number) {
  return new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, quality));
}

async function prepareImage(file: File): Promise<{ blob: Blob; width: number; height: number }> {
  if (!ACCEPTED.includes(file.type)) {
    throw new Error("Please choose a JPEG, PNG, WebP, GIF or AVIF image.");
  }
  const bitmap = await createImageBitmap(file);
  const { width: w, height: h } = bitmap;

  // Keep animated GIFs and already-small files as they are.
  if (file.type === "image/gif" || (Math.max(w, h) <= MAX_DIMENSION && file.size <= 600 * 1024)) {
    bitmap.close();
    return { blob: file, width: w, height: h };
  }

  const scale = Math.min(1, MAX_DIMENSION / Math.max(w, h));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Could not process this image.");
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  // WebP where the browser can encode it, otherwise JPEG (PNG keeps transparency).
  let blob = await canvasToBlob(canvas, "image/webp", 0.85);
  if (!blob || blob.type !== "image/webp") {
    blob = await canvasToBlob(canvas, file.type === "image/png" ? "image/png" : "image/jpeg", 0.85);
  }
  if (!blob) throw new Error("Could not process this image.");
  return { blob, width: canvas.width, height: canvas.height };
}

export async function uploadImage(file: File, token: string): Promise<UploadedMedia> {
  const { blob, width, height } = await prepareImage(file);
  if (blob.size > 4 * 1024 * 1024) {
    throw new Error("This image is still too large after resizing (max 4 MB).");
  }
  const res = await fetch("/api/admin/upload", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": blob.type,
      "x-filename": encodeURIComponent(file.name),
      "x-width": String(width),
      "x-height": String(height),
    },
    body: blob,
  });
  const body = (await res.json().catch(() => ({}))) as { item?: UploadedMedia; error?: string };
  if (!res.ok || !body.item) throw new Error(body.error ?? "Upload failed. Please try again.");
  return body.item;
}
