// Browser-side upload of large files (PDF, video, audio) straight to Vercel Blob.
import { upload } from "@vercel/blob/client";

import { slugify } from "./slug";

export const FILE_ACCEPT = {
  pdf: "application/pdf",
  video: "video/mp4,video/webm",
  audio: "audio/mpeg,audio/mp4,audio/x-m4a,audio/wav",
} as const;

export async function uploadFile(file: File, token: string, onProgress?: (percent: number) => void): Promise<string> {
  const ext = (file.name.match(/\.([a-z0-9]+)$/i)?.[1] ?? "bin").toLowerCase();
  const base = slugify(file.name.replace(/\.[a-z0-9]+$/i, ""), 60) || "file";
  const now = new Date();
  const pathname = `files/${now.getUTCFullYear()}/${String(now.getUTCMonth() + 1).padStart(2, "0")}/${base}.${ext}`;
  const blob = await upload(pathname, file, {
    access: "public",
    handleUploadUrl: "/api/admin/file-upload",
    headers: { authorization: `Bearer ${token}` },
    contentType: file.type || undefined,
    multipart: file.size > 20 * 1024 * 1024,
    onUploadProgress: onProgress ? (p) => onProgress(Math.round(p.percentage)) : undefined,
  });
  return blob.url;
}
