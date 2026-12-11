import { createFileRoute, redirect } from "@tanstack/react-router";

// The blog now lives with News at /news.
export const Route = createFileRoute("/blog/")({
  beforeLoad: () => {
    throw redirect({ to: "/news", statusCode: 301 });
  },
});
