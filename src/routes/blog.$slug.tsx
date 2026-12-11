import { createFileRoute, redirect } from "@tanstack/react-router";

// Old blog post links forward to the same post under /news.
export const Route = createFileRoute("/blog/$slug")({
  beforeLoad: ({ params }) => {
    throw redirect({ to: "/news/$slug", params: { slug: params.slug }, statusCode: 301 });
  },
});
