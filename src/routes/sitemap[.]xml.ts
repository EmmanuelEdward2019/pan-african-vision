import { createFileRoute } from "@tanstack/react-router";

import { listPublishedPosts } from "@/lib/cms-db.server";
import { ORGANS } from "@/lib/organs";

// XML sitemap for search engines, including every published blog post.
const SITE = "https://www.panafricanwomenprojects.org";

const STATIC_PAGES: { path: string; priority: string; changefreq: string }[] = [
  { path: "/", priority: "1.0", changefreq: "weekly" },
  { path: "/about", priority: "0.8", changefreq: "monthly" },
  { path: "/projects", priority: "0.8", changefreq: "monthly" },
  { path: "/events", priority: "0.8", changefreq: "weekly" },
  { path: "/news", priority: "0.8", changefreq: "weekly" },
  { path: "/news/20-million-women-voters-drive", priority: "0.8", changefreq: "monthly" },
  { path: "/blog", priority: "0.9", changefreq: "daily" },
  { path: "/observation", priority: "0.7", changefreq: "monthly" },
  { path: "/gallery", priority: "0.6", changefreq: "monthly" },
  { path: "/trustees", priority: "0.6", changefreq: "yearly" },
  { path: "/directory", priority: "0.5", changefreq: "monthly" },
  { path: "/eno-ben-udensi", priority: "0.5", changefreq: "yearly" },
  { path: "/donate", priority: "0.9", changefreq: "monthly" },
  { path: "/register", priority: "0.7", changefreq: "monthly" },
  { path: "/contact", priority: "0.7", changefreq: "yearly" },
];

function xmlEscape(s: string) {
  return s.replace(/[<>&'"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[c]!);
}

function urlEntry(loc: string, opts: { lastmod?: string; changefreq?: string; priority?: string }) {
  return [
    "  <url>",
    `    <loc>${xmlEscape(loc)}</loc>`,
    opts.lastmod ? `    <lastmod>${opts.lastmod}</lastmod>` : "",
    opts.changefreq ? `    <changefreq>${opts.changefreq}</changefreq>` : "",
    opts.priority ? `    <priority>${opts.priority}</priority>` : "",
    "  </url>",
  ].filter(Boolean).join("\n");
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        let posts: Awaited<ReturnType<typeof listPublishedPosts>> = [];
        try {
          posts = await listPublishedPosts(1000);
        } catch (error) {
          console.error("Sitemap: loading posts failed", error);
        }
        const entries = [
          ...STATIC_PAGES.map((p) => urlEntry(`${SITE}${p.path}`, p)),
          ...ORGANS.map((o) => urlEntry(`${SITE}/organs/${o.slug}`, { changefreq: "yearly", priority: "0.5" })),
          ...posts.map((p) =>
            urlEntry(`${SITE}/blog/${p.slug}`, { lastmod: p.updatedAt.slice(0, 10), changefreq: "monthly", priority: "0.7" }),
          ),
        ];
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join("\n")}\n</urlset>\n`;
        return new Response(xml, {
          headers: {
            "content-type": "application/xml; charset=utf-8",
            "cache-control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
          },
        });
      },
    },
  },
});
