import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Check, Facebook, Link2, Linkedin, Twitter } from "lucide-react";

import empowerment from "@/assets/empowerment.jpg";
import { getPostBySlug } from "@/lib/api/blog.functions";
import { effectiveMetaDescription, effectiveSeoTitle, readingMinutes } from "@/lib/seo-analysis";

const SITE = "https://www.panafricanwomenprojects.org";
const ORG = "Pan African Women Projects";

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params }) => {
    const data = await getPostBySlug({ data: { slug: params.slug } });
    if (!data) throw notFound();
    return data;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Post not found — PAWP" }] };
    const p = loaderData.post;
    const url = `${SITE}/blog/${p.slug}`;
    const title = effectiveSeoTitle(p);
    const description = effectiveMetaDescription(p);
    const image = p.featuredImage || `${SITE}/email/pawp-logo.png`;
    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: p.title,
      description,
      image: [image],
      datePublished: p.publishedAt,
      dateModified: p.updatedAt,
      author: { "@type": p.author && p.author !== ORG ? "Person" : "Organization", name: p.author || ORG },
      publisher: { "@type": "Organization", name: ORG, logo: { "@type": "ImageObject", url: `${SITE}/email/pawp-logo.png` } },
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      keywords: [p.focusKeyword, ...p.tags].filter(Boolean).join(", "),
      articleSection: p.category || undefined,
    };
    return {
      meta: [
        { title: `${title} | PAWP` },
        { name: "description", content: description },
        ...(p.focusKeyword || p.tags.length ? [{ name: "keywords", content: [p.focusKeyword, ...p.tags].filter(Boolean).join(", ") }] : []),
        { property: "og:type", content: "article" },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: url },
        { property: "og:image", content: image },
        ...(p.featuredImageAlt ? [{ property: "og:image:alt", content: p.featuredImageAlt }] : []),
        { property: "og:site_name", content: ORG },
        { property: "article:published_time", content: p.publishedAt ?? "" },
        { property: "article:modified_time", content: p.updatedAt },
        ...(p.category ? [{ property: "article:section", content: p.category }] : []),
        ...p.tags.map((t) => ({ property: "article:tag", content: t })),
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: image },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
    };
  },
  notFoundComponent: PostNotFound,
  component: PostPage,
});

function formatDate(iso: string | null) {
  return iso ? new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "";
}

function PostPage() {
  const { post, related } = Route.useLoaderData();
  const url = `${SITE}/blog/${post.slug}`;

  return (
    <>
      <article>
        <header className="pt-36 pb-10 bg-secondary">
          <div className="container-pa max-w-3xl">
            <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
              <ArrowLeft className="h-4 w-4" /> All stories
            </Link>
            <div className="mt-8 text-xs uppercase tracking-widest text-gold font-semibold">
              {[post.category, formatDate(post.publishedAt), `${readingMinutes(post.contentHtml)} min read`].filter(Boolean).join(" · ")}
            </div>
            <h1 className="mt-4 font-display text-4xl md:text-6xl leading-[1.05] text-balance">{post.title}</h1>
            {post.excerpt && <p className="mt-6 text-xl text-muted-foreground leading-relaxed">{post.excerpt}</p>}
            {post.author && <p className="mt-6 text-sm text-muted-foreground">By <span className="font-semibold text-foreground">{post.author}</span></p>}
          </div>
        </header>

        {post.featuredImage && (
          <div className="container-pa max-w-5xl -mb-2 mt-10">
            <img src={post.featuredImage} alt={post.featuredImageAlt} className="w-full rounded-3xl object-cover aspect-[16/9]" />
          </div>
        )}

        <div className="container-pa max-w-3xl py-14">
          {/* Content is sanitized on save in the admin. */}
          <div className="post-content" dangerouslySetInnerHTML={{ __html: post.contentHtml }} />

          {post.tags.length > 0 && (
            <div className="mt-12 flex flex-wrap gap-2">
              {post.tags.map((t) => (
                <span key={t} className="rounded-full bg-secondary px-3 py-1 text-sm text-muted-foreground">#{t}</span>
              ))}
            </div>
          )}

          <ShareBar url={url} title={post.title} />

          <div className="mt-12 rounded-3xl bg-primary p-8 md:p-10 text-primary-foreground">
            <h2 className="font-display text-2xl md:text-3xl">Support women-led change across Africa</h2>
            <p className="mt-3 opacity-80">Your donation funds voter education, leadership training and community programmes.</p>
            <Link to="/donate" className="mt-6 inline-block rounded-full bg-gold px-7 py-3 font-semibold text-gold-foreground hover:bg-orange-pa transition-colors">
              Donate now
            </Link>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="pb-24">
          <div className="container-pa">
            <h2 className="font-display text-3xl mb-8">Keep reading</h2>
            <div className="grid gap-10 md:grid-cols-3">
              {related.map((r) => (
                <Link key={r.id} to="/blog/$slug" params={{ slug: r.slug }} className="group block">
                  <div className="overflow-hidden rounded-2xl">
                    <img src={r.featuredImage || empowerment} alt={r.featuredImageAlt} loading="lazy" className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="mt-4 text-xs uppercase tracking-widest text-gold font-semibold">{r.category || "News"} · {formatDate(r.publishedAt)}</div>
                  <h3 className="mt-2 text-xl font-display leading-snug group-hover:text-primary transition-colors">{r.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function ShareBar({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const links = [
    { label: "WhatsApp", href: `https://wa.me/?text=${t}%20${u}`, icon: <WhatsAppIcon />, color: "hover:bg-[#25D366] hover:text-white" },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}`, icon: <Facebook className="h-4 w-4" />, color: "hover:bg-[#1877F2] hover:text-white" },
    { label: "X", href: `https://twitter.com/intent/tweet?url=${u}&text=${t}`, icon: <Twitter className="h-4 w-4" />, color: "hover:bg-black hover:text-white" },
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, icon: <Linkedin className="h-4 w-4" />, color: "hover:bg-[#0A66C2] hover:text-white" },
  ];
  return (
    <div className="mt-12 flex flex-wrap items-center gap-3 border-t border-border pt-8">
      <span className="text-sm font-semibold mr-2">Share this story</span>
      {links.map((l) => (
        <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${l.label}`} className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-border transition-colors ${l.color}`}>
          {l.icon}
        </a>
      ))}
      <button
        type="button"
        onClick={() => { navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
        className="inline-flex h-10 items-center gap-2 rounded-full border border-border px-4 text-sm hover:bg-secondary"
      >
        {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />} {copied ? "Copied" : "Copy link"}
      </button>
    </div>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35zM12.05 21.8h-.01a9.8 9.8 0 0 1-5-1.37l-.36-.21-3.72.98 1-3.63-.24-.37a9.8 9.8 0 0 1-1.5-5.22c0-5.42 4.42-9.84 9.85-9.84a9.78 9.78 0 0 1 9.84 9.85c0 5.43-4.42 9.84-9.86 9.84zm8.38-18.22A11.77 11.77 0 0 0 12.05.1C5.5.1.17 5.43.17 11.98c0 2.1.55 4.14 1.59 5.94L.07 24l6.23-1.63a11.86 11.86 0 0 0 5.75 1.46h.01c6.55 0 11.88-5.33 11.88-11.88 0-3.17-1.24-6.16-3.5-8.4z" />
    </svg>
  );
}

function PostNotFound() {
  return (
    <section className="pt-40 pb-24">
      <div className="container-pa max-w-xl text-center">
        <h1 className="font-display text-4xl">Story not found</h1>
        <p className="mt-4 text-muted-foreground">This post may have been moved or unpublished.</p>
        <Link to="/blog" className="mt-8 inline-block rounded-full bg-primary px-7 py-3 font-semibold text-primary-foreground">Browse all stories</Link>
      </div>
    </section>
  );
}
