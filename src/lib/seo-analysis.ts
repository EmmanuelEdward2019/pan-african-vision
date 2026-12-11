// SEO checks for the post editor, in the spirit of Yoast SEO.

export type SeoCheck = {
  id: string;
  status: "good" | "ok" | "bad";
  label: string;
};

export type SeoInput = {
  title: string;
  seoTitle: string;
  metaDescription: string;
  slug: string;
  focusKeyword: string;
  contentHtml: string;
  featuredImage: string;
  featuredImageAlt: string;
  excerpt: string;
};

export const SEO_TITLE_MAX = 60;
export const META_MIN = 120;
export const META_MAX = 160;
export const MIN_WORDS = 300;

export function htmlToText(html: string) {
  return html
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&[a-z]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function countWords(text: string) {
  return text ? text.split(/\s+/).filter(Boolean).length : 0;
}

export function readingMinutes(html: string) {
  return Math.max(1, Math.round(countWords(htmlToText(html)) / 200));
}

function includesPhrase(haystack: string, phrase: string) {
  return haystack.toLowerCase().includes(phrase.toLowerCase());
}

function countOccurrences(text: string, phrase: string) {
  if (!phrase) return 0;
  const escaped = phrase.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return (text.toLowerCase().match(new RegExp(`\\b${escaped}\\b`, "g")) ?? []).length;
}

export function effectiveSeoTitle(i: Pick<SeoInput, "seoTitle" | "title">) {
  return (i.seoTitle || i.title).trim();
}

export function effectiveMetaDescription(i: Pick<SeoInput, "metaDescription" | "excerpt" | "contentHtml">) {
  const raw = i.metaDescription.trim() || i.excerpt.trim() || htmlToText(i.contentHtml);
  return raw.length > META_MAX ? `${raw.slice(0, META_MAX - 1).trimEnd()}…` : raw;
}

export function analyzeSeo(i: SeoInput): { checks: SeoCheck[]; score: number; rating: "good" | "ok" | "bad" } {
  const text = htmlToText(i.contentHtml);
  const words = countWords(text);
  const kw = i.focusKeyword.trim();
  const seoTitle = effectiveSeoTitle(i);
  const meta = i.metaDescription.trim();
  const firstParagraph = htmlToText(i.contentHtml.match(/<p[^>]*>([\s\S]*?)<\/p>/i)?.[1] ?? "");
  const subheadings = [...i.contentHtml.matchAll(/<h[2-4][^>]*>([\s\S]*?)<\/h[2-4]>/gi)].map((m) => htmlToText(m[1]));
  const images = [...i.contentHtml.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
  const imagesMissingAlt = images.filter((tag) => !/\balt="[^"]+"/i.test(tag)).length;
  const links = [...i.contentHtml.matchAll(/<a\b[^>]*href="([^"]*)"/gi)].map((m) => m[1]);
  const internalLinks = links.filter((h) => h.startsWith("/") || /panafricanwomenprojects\.org/i.test(h)).length;
  const externalLinks = links.length - internalLinks;
  const checks: SeoCheck[] = [];
  const add = (id: string, status: SeoCheck["status"], label: string) => checks.push({ id, status, label });

  if (!kw) {
    add("kw", "bad", "Set a focus keyphrase: the main phrase people would search to find this post.");
  } else {
    add("kw-title", includesPhrase(seoTitle, kw) ? "good" : "bad",
      includesPhrase(seoTitle, kw) ? "Focus keyphrase appears in the SEO title." : "Add the focus keyphrase to the SEO title.");
    add("kw-meta", includesPhrase(meta, kw) ? "good" : "bad",
      includesPhrase(meta, kw) ? "Focus keyphrase appears in the meta description." : "Add the focus keyphrase to the meta description.");
    const kwSlug = kw.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    add("kw-slug", i.slug.includes(kwSlug) ? "good" : "ok",
      i.slug.includes(kwSlug) ? "Focus keyphrase appears in the URL slug." : "Consider using the focus keyphrase in the URL slug.");
    add("kw-intro", includesPhrase(firstParagraph, kw) ? "good" : "ok",
      includesPhrase(firstParagraph, kw) ? "Focus keyphrase appears in the first paragraph." : "Use the focus keyphrase in the first paragraph.");
    add("kw-subheading", subheadings.some((h) => includesPhrase(h, kw)) ? "good" : "ok",
      subheadings.some((h) => includesPhrase(h, kw)) ? "Focus keyphrase appears in a subheading." : "Use the focus keyphrase in at least one subheading (H2/H3).");
    const occurrences = countOccurrences(text, kw);
    const density = words ? (occurrences * countWords(kw) * 100) / words : 0;
    add("kw-density",
      density >= 0.5 && density <= 3 ? "good" : occurrences > 0 ? "ok" : "bad",
      `Keyphrase density is ${density.toFixed(1)}% (${occurrences} time${occurrences === 1 ? "" : "s"}). Aim for 0.5–3%.`);
  }

  add("title-length",
    seoTitle.length === 0 ? "bad" : seoTitle.length <= SEO_TITLE_MAX && seoTitle.length >= 30 ? "good" : "ok",
    seoTitle.length === 0
      ? "Add a title."
      : `SEO title is ${seoTitle.length} characters. ${seoTitle.length > SEO_TITLE_MAX ? "Shorten it so Google doesn't cut it off (max 60)." : seoTitle.length < 30 ? "It could be a little longer (30–60 works best)." : "Good length."}`);

  add("meta-length",
    !meta ? "bad" : meta.length >= META_MIN && meta.length <= META_MAX ? "good" : "ok",
    !meta
      ? "Write a meta description: the summary shown under your title in Google."
      : `Meta description is ${meta.length} characters. ${meta.length < META_MIN ? "Make it longer (120–160)." : meta.length > META_MAX ? "Shorten it (max 160)." : "Good length."}`);

  add("length", words >= MIN_WORDS ? "good" : words >= 150 ? "ok" : "bad",
    `The post has ${words} words. ${words >= MIN_WORDS ? "Good." : `Aim for at least ${MIN_WORDS} words.`}`);

  add("subheadings", subheadings.length > 0 || words < 300 ? "good" : "ok",
    subheadings.length > 0 ? "The post uses subheadings to structure the text." : "Break up longer text with subheadings (H2/H3).");

  add("featured-image",
    i.featuredImage ? (i.featuredImageAlt.trim() ? "good" : "ok") : "bad",
    i.featuredImage
      ? i.featuredImageAlt.trim() ? "Featured image has alt text." : "Add alt text to the featured image."
      : "Add a featured image: it's used in Google, WhatsApp and social previews.");

  if (images.length) {
    add("img-alt", imagesMissingAlt === 0 ? "good" : "ok",
      imagesMissingAlt === 0 ? "All images in the post have alt text." : `${imagesMissingAlt} image(s) in the post are missing alt text.`);
  }

  add("internal-links", internalLinks > 0 ? "good" : "ok",
    internalLinks > 0 ? "The post links to other pages on the site." : "Link to at least one other page on the site (e.g. Donate or a related post).");
  add("external-links", externalLinks > 0 ? "good" : "ok",
    externalLinks > 0 ? "The post links to external sources." : "Consider linking to a credible external source.");

  const points = checks.reduce((sum, c) => sum + (c.status === "good" ? 2 : c.status === "ok" ? 1 : 0), 0);
  const score = Math.round((points / (checks.length * 2)) * 100);
  const rating = score >= 75 ? "good" : score >= 45 ? "ok" : "bad";
  return { checks: checks.sort((a, b) => order(a.status) - order(b.status)), score, rating };
}

function order(s: SeoCheck["status"]) {
  return s === "bad" ? 0 : s === "ok" ? 1 : 2;
}
