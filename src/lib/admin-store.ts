// ─── Admin Store — localStorage-backed CMS data layer ───

const SUPER_ADMIN_TOKEN = "PAWP-ADMIN-2026-SUPERKEY";

// ─── Types ───

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  content: string;
  img?: string;
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  location: string;
  theme: string;
  preview: string;
  content: string;
}

export interface Submission {
  id: string;
  type: "contact" | "volunteer" | "member";
  name: string;
  email: string;
  date: string;
  details: Record<string, string>;
}

export interface Donation {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  amount: number;
  currency: string;
  donationType: string;
  date: string;
  reference?: string;
}

// ─── Keys ───

const KEYS = {
  blog: "pawp_blog",
  events: "pawp_events",
  submissions: "pawp_submissions",
  donations: "pawp_donations",
  tokens: "pawp_tokens",
  seeded: "pawp_seeded",
} as const;

// ─── Seed Data ───

const SEED_BLOGS: BlogPost[] = [
  { id: "b1", title: "Inside the build: Liberia's community maternity centre", category: "Health", date: "May 2026", excerpt: "How a women-led cooperative is shaping West Africa's next model of community health.", content: "How a women-led cooperative is shaping West Africa's next model of community health. The centre in Liberia represents a new approach to maternal care, driven entirely by the community it serves." },
  { id: "b2", title: "The classroom revolution rural Africa actually needs", category: "Education", date: "Apr 2026", excerpt: "Why scholarships alone are not enough — and what local school-building is teaching us.", content: "Why scholarships alone are not enough — and what local school-building is teaching us. Across rural Africa, the gap between access and quality is widening." },
  { id: "b3", title: "Cooperatives over charity: capital in women's hands", category: "Empowerment", date: "Mar 2026", excerpt: "A new generation of African women entrepreneurs is rewriting the rules of development.", content: "A new generation of African women entrepreneurs is rewriting the rules of development. By channeling capital directly through cooperatives, we see sustainable results." },
  { id: "b4", title: "Why women observers change election outcomes", category: "Democracy", date: "Feb 2026", excerpt: "Lessons from PAWP's most recent observation missions across the continent.", content: "Lessons from PAWP's most recent observation missions across the continent. Female observers bring unique perspectives and improve polling station transparency." },
  { id: "b5", title: "Ending preventable maternal mortality in rural Africa", category: "Maternal Health", date: "Jan 2026", excerpt: "The data, the dignity and the design of a continental response.", content: "The data, the dignity and the design of a continental response. Preventable maternal mortality remains one of Africa's most pressing health challenges." },
  { id: "b6", title: "Anti-FGM: a continental coalition emerges", category: "Advocacy", date: "Dec 2025", excerpt: "How community leaders are joining forces across borders to end the practice.", content: "How community leaders are joining forces across borders to end the practice. The coalition spans 12 countries and is led predominantly by women survivors." },
];

const SEED_EVENTS: EventItem[] = [
  { id: "e1", title: "African Youths Development Entertainment Awards Night 2024", date: "March 15, 2024", location: "Monrovia, Liberia", theme: "EMPOWERING YOUTHS TO EXCELL", preview: "A West African edition held in Liberia focusing on promoting talented youths in entertainment.", content: "The Awards was a West African edition held in Liberia at the Ocean Drive Beach & Resort, Sinkor, Congo Town, Monrovia." },
  { id: "e2", title: "African Fashion Competition and Awards 2012", date: "November 22, 2012", location: "Uyo, Akwa Ibom, Nigeria", theme: "Promoting African Heritage and Creative Enterprise", preview: "Empowering African youths and women to promote creative enterprise across the continent through fashion.", content: "Hosted at Le Méridien Hotel, Uyo, this event was part of our mandate to empower African youths and women." },
  { id: "e3", title: "Pan African Women Conference 2009", date: "2009", location: "Nigeria", theme: "Women in Development", preview: "The inaugural Pan African Women Conference bringing together women leaders from across the continent.", content: "The inaugural Pan African Women Conference established the vision of a continental network of women leaders." },
];

// ─── Helpers ───

function get<T>(key: string): T[] {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function set<T>(key: string, data: T[]) {
  localStorage.setItem(key, JSON.stringify(data));
}

function uid(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

// ─── Seed ───

export function seedIfNeeded() {
  if (typeof window === "undefined") return;
  if (localStorage.getItem(KEYS.seeded)) return;
  set(KEYS.blog, SEED_BLOGS);
  set(KEYS.events, SEED_EVENTS);
  localStorage.setItem(KEYS.seeded, "1");
}

// ─── Auth ───

export function authenticate(token: string): { valid: boolean; isSuperAdmin: boolean } {
  if (token === SUPER_ADMIN_TOKEN) return { valid: true, isSuperAdmin: true };
  const tokens: string[] = get(KEYS.tokens);
  if (tokens.includes(token)) return { valid: true, isSuperAdmin: false };
  return { valid: false, isSuperAdmin: false };
}

export function isSuperAdmin(token: string): boolean {
  return token === SUPER_ADMIN_TOKEN;
}

export function getTokens(): string[] {
  return get(KEYS.tokens);
}

export function addToken(): string {
  const token = "PAWP-" + uid().toUpperCase();
  const tokens = getTokens();
  tokens.push(token);
  set(KEYS.tokens, tokens);
  return token;
}

export function removeToken(token: string) {
  const tokens = getTokens().filter((t) => t !== token);
  set(KEYS.tokens, tokens);
}

// ─── Blog ───

export function getBlogs(): BlogPost[] {
  return get(KEYS.blog);
}

export function saveBlog(post: Omit<BlogPost, "id"> & { id?: string }): BlogPost {
  const blogs = getBlogs();
  if (post.id) {
    const idx = blogs.findIndex((b) => b.id === post.id);
    if (idx >= 0) { blogs[idx] = post as BlogPost; set(KEYS.blog, blogs); return blogs[idx]; }
  }
  const newPost: BlogPost = { ...post, id: uid() };
  blogs.unshift(newPost);
  set(KEYS.blog, blogs);
  return newPost;
}

export function deleteBlog(id: string) {
  set(KEYS.blog, getBlogs().filter((b) => b.id !== id));
}

// ─── Events ───

export function getEvents(): EventItem[] {
  return get(KEYS.events);
}

export function saveEvent(ev: Omit<EventItem, "id"> & { id?: string }): EventItem {
  const events = getEvents();
  if (ev.id) {
    const idx = events.findIndex((e) => e.id === ev.id);
    if (idx >= 0) { events[idx] = ev as EventItem; set(KEYS.events, events); return events[idx]; }
  }
  const newEv: EventItem = { ...ev, id: uid() };
  events.unshift(newEv);
  set(KEYS.events, events);
  return newEv;
}

export function deleteEvent(id: string) {
  set(KEYS.events, getEvents().filter((e) => e.id !== id));
}

// ─── Submissions ───

export function getSubmissions(): Submission[] {
  return get(KEYS.submissions);
}

export function saveSubmission(sub: Omit<Submission, "id">): Submission {
  const subs = getSubmissions();
  const newSub: Submission = { ...sub, id: uid() };
  subs.unshift(newSub);
  set(KEYS.submissions, subs);
  return newSub;
}

// ─── Donations ───

export function getDonations(): Donation[] {
  return get(KEYS.donations);
}

export function saveDonation(don: Omit<Donation, "id">): Donation {
  const donations = getDonations();
  const newDon: Donation = { ...don, id: uid() };
  donations.unshift(newDon);
  set(KEYS.donations, donations);
  return newDon;
}
