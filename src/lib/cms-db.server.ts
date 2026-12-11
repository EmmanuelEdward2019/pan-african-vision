import { ensureSchema, getSql } from "./db.server";

// ─── Posts ───

export type PostStatus = "draft" | "published";

export type Post = {
  id: string;
  slug: string;
  title: string;
  contentHtml: string;
  excerpt: string;
  featuredImage: string;
  featuredImageAlt: string;
  category: string;
  tags: string[];
  status: PostStatus;
  seoTitle: string;
  metaDescription: string;
  focusKeyword: string;
  author: string;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type PostInput = Omit<Post, "id" | "createdAt" | "updatedAt"> & { id?: string };

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function toPost(r: any): Post {
  return {
    id: String(r.id),
    slug: r.slug,
    title: r.title,
    contentHtml: r.content_html ?? "",
    excerpt: r.excerpt,
    featuredImage: r.featured_image,
    featuredImageAlt: r.featured_image_alt,
    category: r.category,
    tags: r.tags ?? [],
    status: r.status === "published" ? "published" : "draft",
    seoTitle: r.seo_title,
    metaDescription: r.meta_description,
    focusKeyword: r.focus_keyword,
    author: r.author,
    publishedAt: r.published_at ? new Date(r.published_at).toISOString() : null,
    createdAt: new Date(r.created_at).toISOString(),
    updatedAt: new Date(r.updated_at).toISOString(),
  };
}

/** Admin list: everything except the (potentially large) body. */
export async function listAllPosts(): Promise<Post[]> {
  await ensureSchema();
  const sql = getSql();
  const rows = await sql`
    SELECT id, slug, title, '' AS content_html, excerpt, featured_image, featured_image_alt, category, tags,
           status, seo_title, meta_description, focus_keyword, author, published_at, created_at, updated_at
    FROM posts
    ORDER BY COALESCE(published_at, updated_at) DESC
  `;
  return rows.map(toPost);
}

export async function getPostById(id: string): Promise<Post | null> {
  await ensureSchema();
  const sql = getSql();
  const [row] = await sql`SELECT * FROM posts WHERE id = ${id}`;
  return row ? toPost(row) : null;
}

/** Public: published posts whose publish date has arrived. */
export async function listPublishedPosts(limit = 100): Promise<Post[]> {
  await ensureSchema();
  const sql = getSql();
  const rows = await sql`
    SELECT id, slug, title, '' AS content_html, excerpt, featured_image, featured_image_alt, category, tags,
           status, seo_title, meta_description, focus_keyword, author, published_at, created_at, updated_at
    FROM posts
    WHERE status = 'published' AND published_at <= now()
    ORDER BY published_at DESC
    LIMIT ${limit}
  `;
  return rows.map(toPost);
}

export async function getPublishedPostBySlug(slug: string): Promise<Post | null> {
  await ensureSchema();
  const sql = getSql();
  const [row] = await sql`
    SELECT * FROM posts WHERE slug = ${slug} AND status = 'published' AND published_at <= now()
  `;
  return row ? toPost(row) : null;
}

// Slugs already used by hand-built pages under /news.
const RESERVED_POST_SLUGS = new Set(["20-million-women-voters-drive"]);

async function uniqueSlug(base: string, excludeId?: string) {
  const sql = getSql();
  const rows = await sql`
    SELECT slug FROM posts
    WHERE (slug = ${base} OR slug LIKE ${base + "-%"}) AND (${excludeId ?? null}::bigint IS NULL OR id <> ${excludeId ?? null}::bigint)
  `;
  const taken = new Set([...RESERVED_POST_SLUGS, ...rows.map((r) => r.slug as string)]);
  if (!taken.has(base)) return base;
  for (let i = 2; ; i++) if (!taken.has(`${base}-${i}`)) return `${base}-${i}`;
}

export async function savePost(p: PostInput): Promise<Post> {
  await ensureSchema();
  const sql = getSql();
  const slug = await uniqueSlug(p.slug, p.id);
  const publishedAt =
    p.status === "published" ? (p.publishedAt ?? new Date().toISOString()) : p.publishedAt;

  if (p.id) {
    const [row] = await sql`
      UPDATE posts SET
        slug = ${slug}, title = ${p.title}, content_html = ${p.contentHtml}, excerpt = ${p.excerpt},
        featured_image = ${p.featuredImage}, featured_image_alt = ${p.featuredImageAlt},
        category = ${p.category}, tags = ${p.tags}, status = ${p.status},
        seo_title = ${p.seoTitle}, meta_description = ${p.metaDescription}, focus_keyword = ${p.focusKeyword},
        author = ${p.author}, published_at = ${publishedAt}, updated_at = now()
      WHERE id = ${p.id}
      RETURNING *
    `;
    if (!row) throw new Error("Post not found");
    return toPost(row);
  }
  const [row] = await sql`
    INSERT INTO posts (slug, title, content_html, excerpt, featured_image, featured_image_alt, category, tags,
                       status, seo_title, meta_description, focus_keyword, author, published_at)
    VALUES (${slug}, ${p.title}, ${p.contentHtml}, ${p.excerpt}, ${p.featuredImage}, ${p.featuredImageAlt},
            ${p.category}, ${p.tags}, ${p.status}, ${p.seoTitle}, ${p.metaDescription}, ${p.focusKeyword},
            ${p.author}, ${publishedAt})
    RETURNING *
  `;
  return toPost(row);
}

export async function deletePost(id: string) {
  await ensureSchema();
  const sql = getSql();
  await sql`DELETE FROM posts WHERE id = ${id}`;
}

// ─── Media ───

export type MediaItem = {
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

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function toMedia(r: any): MediaItem {
  return {
    id: String(r.id),
    url: r.url,
    pathname: r.pathname,
    filename: r.filename,
    contentType: r.content_type,
    size: Number(r.size),
    width: r.width,
    height: r.height,
    alt: r.alt,
    createdAt: new Date(r.created_at).toISOString(),
  };
}

export async function insertMedia(m: Omit<MediaItem, "id" | "createdAt">): Promise<MediaItem> {
  await ensureSchema();
  const sql = getSql();
  const [row] = await sql`
    INSERT INTO media (url, pathname, filename, content_type, size, width, height, alt)
    VALUES (${m.url}, ${m.pathname}, ${m.filename}, ${m.contentType}, ${m.size}, ${m.width}, ${m.height}, ${m.alt})
    RETURNING *
  `;
  return toMedia(row);
}

export async function listMedia(): Promise<MediaItem[]> {
  await ensureSchema();
  const sql = getSql();
  const rows = await sql`SELECT * FROM media ORDER BY created_at DESC LIMIT 1000`;
  return rows.map(toMedia);
}

export async function updateMediaAlt(id: string, alt: string) {
  await ensureSchema();
  const sql = getSql();
  await sql`UPDATE media SET alt = ${alt} WHERE id = ${id}`;
}

export async function deleteMediaRow(id: string): Promise<MediaItem | null> {
  await ensureSchema();
  const sql = getSql();
  const [row] = await sql`DELETE FROM media WHERE id = ${id} RETURNING *`;
  return row ? toMedia(row) : null;
}

// ─── Dashboard overview ───

export async function getOverviewStats() {
  await ensureSchema();
  const sql = getSql();
  const [donations] = await sql`
    SELECT
      COALESCE(SUM(amount_kobo) FILTER (WHERE currency = 'NGN'), 0) AS total_kobo,
      COUNT(*) AS total_count,
      COALESCE(SUM(amount_kobo) FILTER (WHERE currency = 'NGN' AND paid_at >= date_trunc('month', now())), 0) AS month_kobo,
      COUNT(*) FILTER (WHERE paid_at >= date_trunc('month', now())) AS month_count
    FROM donations
  `;
  const monthly = await sql`
    SELECT to_char(date_trunc('month', paid_at), 'YYYY-MM') AS month,
           COALESCE(SUM(amount_kobo) FILTER (WHERE currency = 'NGN'), 0) AS kobo,
           COUNT(*) AS count
    FROM donations
    WHERE paid_at >= date_trunc('month', now()) - interval '5 months'
    GROUP BY 1 ORDER BY 1
  `;
  const [subs] = await sql`
    SELECT COUNT(*) FILTER (WHERE status = 'new') AS new_count,
           COUNT(*) FILTER (WHERE type = 'volunteer') AS volunteers,
           COUNT(*) FILTER (WHERE type = 'member') AS members,
           COUNT(*) FILTER (WHERE type = 'contact') AS contacts
    FROM submissions
  `;
  const [posts] = await sql`
    SELECT COUNT(*) FILTER (WHERE status = 'published') AS published,
           COUNT(*) FILTER (WHERE status = 'draft') AS drafts
    FROM posts
  `;
  const recentDonations = await sql`
    SELECT reference, donor_name, email, amount_kobo, currency, paid_at
    FROM donations ORDER BY paid_at DESC LIMIT 5
  `;
  const recentSubmissions = await sql`
    SELECT id, type, name, email, status, created_at
    FROM submissions ORDER BY created_at DESC LIMIT 5
  `;
  return {
    donations: {
      totalNgn: Number(donations.total_kobo) / 100,
      totalCount: Number(donations.total_count),
      monthNgn: Number(donations.month_kobo) / 100,
      monthCount: Number(donations.month_count),
      monthly: monthly.map((m) => ({ month: m.month as string, ngn: Number(m.kobo) / 100, count: Number(m.count) })),
    },
    submissions: {
      newCount: Number(subs.new_count),
      volunteers: Number(subs.volunteers),
      members: Number(subs.members),
      contacts: Number(subs.contacts),
    },
    posts: { published: Number(posts.published), drafts: Number(posts.drafts) },
    recentDonations: recentDonations.map((d) => ({
      reference: d.reference as string,
      name: d.donor_name as string,
      email: d.email as string,
      amount: Number(d.amount_kobo) / 100,
      currency: d.currency as string,
      paidAt: new Date(d.paid_at).toISOString(),
    })),
    recentSubmissions: recentSubmissions.map((s) => ({
      id: String(s.id),
      type: s.type as string,
      name: s.name as string,
      email: s.email as string,
      status: s.status as string,
      date: new Date(s.created_at).toISOString(),
    })),
  };
}

// ─── Events ───

export type GalleryImage = { url: string; alt: string };

export type EventRecord = {
  id: string;
  slug: string;
  title: string;
  theme: string;
  summary: string;
  contentHtml: string;
  location: string;
  startsAt: string;
  endsAt: string | null;
  coverImage: string;
  coverImageAlt: string;
  gallery: GalleryImage[];
  registrationUrl: string;
  featured: boolean;
  status: "draft" | "published";
  /** Optional text shown instead of the computed date, e.g. "2009". */
  dateLabel: string;
  highlightsTitle: string;
  highlights: GalleryImage[];
  attachmentUrl: string;
  attachmentLabel: string;
  createdAt: string;
  updatedAt: string;
};

export type EventInput = Omit<EventRecord, "id" | "slug" | "createdAt" | "updatedAt"> & { id?: string; slug: string };

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function toEvent(r: any): EventRecord {
  return {
    id: String(r.id),
    slug: r.slug,
    title: r.title,
    theme: r.theme,
    summary: r.summary,
    contentHtml: r.content_html ?? "",
    location: r.location,
    startsAt: new Date(r.starts_at).toISOString(),
    endsAt: r.ends_at ? new Date(r.ends_at).toISOString() : null,
    coverImage: r.cover_image,
    coverImageAlt: r.cover_image_alt,
    gallery: Array.isArray(r.gallery) ? r.gallery : [],
    registrationUrl: r.registration_url,
    featured: !!r.featured,
    status: r.status === "published" ? "published" : "draft",
    dateLabel: r.date_label ?? "",
    highlightsTitle: r.highlights_title ?? "",
    highlights: Array.isArray(r.highlights) ? r.highlights : [],
    attachmentUrl: r.attachment_url ?? "",
    attachmentLabel: r.attachment_label ?? "",
    createdAt: new Date(r.created_at).toISOString(),
    updatedAt: new Date(r.updated_at).toISOString(),
  };
}

async function uniqueEventSlug(base: string, excludeId?: string) {
  const sql = getSql();
  const rows = await sql`
    SELECT slug FROM events
    WHERE (slug = ${base} OR slug LIKE ${base + "-%"}) AND (${excludeId ?? null}::bigint IS NULL OR id <> ${excludeId ?? null}::bigint)
  `;
  const taken = new Set([...RESERVED_POST_SLUGS, ...rows.map((r) => r.slug as string)]);
  if (!taken.has(base)) return base;
  for (let i = 2; ; i++) if (!taken.has(`${base}-${i}`)) return `${base}-${i}`;
}

export async function listAllEvents(): Promise<EventRecord[]> {
  await ensureSchema();
  const sql = getSql();
  const rows = await sql`SELECT * FROM events ORDER BY starts_at DESC`;
  return rows.map(toEvent);
}

export async function getEventById(id: string): Promise<EventRecord | null> {
  await ensureSchema();
  const sql = getSql();
  const [row] = await sql`SELECT * FROM events WHERE id = ${id}`;
  return row ? toEvent(row) : null;
}

export async function listPublishedEvents(): Promise<EventRecord[]> {
  await ensureSchema();
  const sql = getSql();
  const rows = await sql`SELECT * FROM events WHERE status = 'published' ORDER BY starts_at DESC`;
  return rows.map(toEvent);
}

export async function saveEvent(e: EventInput): Promise<EventRecord> {
  await ensureSchema();
  const sql = getSql();
  const slug = await uniqueEventSlug(e.slug, e.id);
  const gallery = JSON.stringify(e.gallery);
  const highlights = JSON.stringify(e.highlights);
  if (e.id) {
    const [row] = await sql`
      UPDATE events SET
        slug = ${slug}, title = ${e.title}, theme = ${e.theme}, summary = ${e.summary},
        content_html = ${e.contentHtml}, location = ${e.location}, starts_at = ${e.startsAt}, ends_at = ${e.endsAt},
        cover_image = ${e.coverImage}, cover_image_alt = ${e.coverImageAlt}, gallery = ${gallery}::jsonb,
        registration_url = ${e.registrationUrl}, featured = ${e.featured}, status = ${e.status},
        date_label = ${e.dateLabel}, highlights_title = ${e.highlightsTitle}, highlights = ${highlights}::jsonb,
        attachment_url = ${e.attachmentUrl}, attachment_label = ${e.attachmentLabel}, updated_at = now()
      WHERE id = ${e.id}
      RETURNING *
    `;
    if (!row) throw new Error("Event not found");
    return toEvent(row);
  }
  const [row] = await sql`
    INSERT INTO events (slug, title, theme, summary, content_html, location, starts_at, ends_at, cover_image,
                        cover_image_alt, gallery, registration_url, featured, status,
                        date_label, highlights_title, highlights, attachment_url, attachment_label)
    VALUES (${slug}, ${e.title}, ${e.theme}, ${e.summary}, ${e.contentHtml}, ${e.location}, ${e.startsAt}, ${e.endsAt},
            ${e.coverImage}, ${e.coverImageAlt}, ${gallery}::jsonb, ${e.registrationUrl}, ${e.featured}, ${e.status},
            ${e.dateLabel}, ${e.highlightsTitle}, ${highlights}::jsonb, ${e.attachmentUrl}, ${e.attachmentLabel})
    RETURNING *
  `;
  return toEvent(row);
}

export async function deleteEvent(id: string) {
  await ensureSchema();
  const sql = getSql();
  await sql`DELETE FROM events WHERE id = ${id}`;
}

// ─── Editable page content (key → JSON document) ───

export async function getSiteContent<T>(key: string): Promise<{ data: T; updatedAt: string } | null> {
  await ensureSchema();
  const sql = getSql();
  const [row] = await sql`SELECT data, updated_at FROM site_content WHERE key = ${key}`;
  return row ? { data: row.data as T, updatedAt: new Date(row.updated_at).toISOString() } : null;
}

export async function setSiteContent(key: string, data: unknown): Promise<string> {
  await ensureSchema();
  const sql = getSql();
  const [row] = await sql`
    INSERT INTO site_content (key, data, updated_at) VALUES (${key}, ${JSON.stringify(data)}::jsonb, now())
    ON CONFLICT (key) DO UPDATE SET data = EXCLUDED.data, updated_at = now()
    RETURNING updated_at
  `;
  return new Date(row.updated_at).toISOString();
}

export async function deleteSiteContent(key: string): Promise<void> {
  await ensureSchema();
  const sql = getSql();
  await sql`DELETE FROM site_content WHERE key = ${key}`;
}
