import { createFileRoute } from "@tanstack/react-router";
import { put } from "@vercel/blob";

import { isServerAdminToken } from "@/lib/admin-auth.server";
import { insertMedia } from "@/lib/cms-db.server";
import { slugify } from "@/lib/slug";

// Image upload for the admin media library. The browser resizes images before
// sending, so bodies stay well under the 4.5 MB function limit.

const MAX_BYTES = 4 * 1024 * 1024;
const ALLOWED: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/avif": "avif",
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

export const Route = createFileRoute("/api/admin/upload")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const auth = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ?? "";
        if (!isServerAdminToken(auth)) return json({ error: "Unauthorized" }, 401);

        const contentType = (request.headers.get("content-type") ?? "").split(";")[0].trim();
        const ext = ALLOWED[contentType];
        if (!ext) return json({ error: "Only JPEG, PNG, WebP, GIF or AVIF images can be uploaded." }, 415);

        const body = await request.arrayBuffer();
        if (body.byteLength === 0) return json({ error: "Empty file" }, 400);
        if (body.byteLength > MAX_BYTES) return json({ error: "Image is too large (max 4 MB after resizing)." }, 413);

        const rawName = decodeURIComponent(request.headers.get("x-filename") ?? "image");
        const base = slugify(rawName.replace(/\.[a-z0-9]+$/i, ""), 60) || "image";
        const now = new Date();
        const pathname = `media/${now.getUTCFullYear()}/${String(now.getUTCMonth() + 1).padStart(2, "0")}/${base}.${ext}`;
        const width = Number(request.headers.get("x-width")) || null;
        const height = Number(request.headers.get("x-height")) || null;

        try {
          const blob = await put(pathname, body, {
            access: "public",
            contentType,
            addRandomSuffix: true,
            cacheControlMaxAge: 60 * 60 * 24 * 365,
          });
          const item = await insertMedia({
            url: blob.url,
            pathname: blob.pathname,
            filename: `${base}.${ext}`,
            contentType,
            size: body.byteLength,
            width,
            height,
            alt: "",
          });
          return json({ ok: true, item });
        } catch (error) {
          console.error("Upload failed:", error);
          return json({ error: "Upload failed. Please try again." }, 500);
        }
      },
    },
  },
});
