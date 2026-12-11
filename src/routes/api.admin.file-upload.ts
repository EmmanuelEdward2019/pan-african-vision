import { createFileRoute } from "@tanstack/react-router";
import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";

import { isServerAdminToken } from "@/lib/admin-auth.server";

// Issues short-lived tokens so the admin can upload large files (PDF programmes,
// video and audio reports) straight from the browser to Vercel Blob.

const FILE_TYPES = ["application/pdf", "video/mp4", "video/webm", "audio/mpeg", "audio/mp4", "audio/x-m4a", "audio/wav"];
const MAX_BYTES = 500 * 1024 * 1024;

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
}

export const Route = createFileRoute("/api/admin/file-upload")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const auth = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ?? "";
        if (!isServerAdminToken(auth)) return json({ error: "Unauthorized" }, 401);
        try {
          const body = (await request.json()) as HandleUploadBody;
          const result = await handleUpload({
            body,
            request,
            onBeforeGenerateToken: async (pathname) => {
              if (!pathname.startsWith("files/")) throw new Error("Invalid upload path");
              return { allowedContentTypes: FILE_TYPES, maximumSizeInBytes: MAX_BYTES, addRandomSuffix: true, cacheControlMaxAge: 60 * 60 * 24 * 365 };
            },
          });
          return json(result);
        } catch (error) {
          console.error("File upload token failed:", error);
          return json({ error: error instanceof Error ? error.message : "Upload failed" }, 400);
        }
      },
    },
  },
});
