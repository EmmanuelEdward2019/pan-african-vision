import { useCallback, useEffect, useMemo, useState } from "react";
import { ExternalLink, FileText, Megaphone, Pencil, Plus, Search, Trash2 } from "lucide-react";

import { adminDeletePost, adminListPosts } from "@/lib/api/cms.functions";
import { PostEditor } from "./post-editor";
import { CampaignEditor } from "./campaign-editor";
import { CAMPAIGN_SLUG, DEFAULT_CAMPAIGN, resolveImage } from "@/lib/campaign-content";

type PostSummary = {
  id: string;
  slug: string;
  title: string;
  category: string;
  status: "draft" | "published";
  featuredImage: string;
  publishedAt: string | null;
  updatedAt: string;
};

const FILTERS = ["All", "Published", "Scheduled", "Drafts"] as const;

function postState(p: PostSummary) {
  if (p.status === "draft") return "Drafts";
  return p.publishedAt && new Date(p.publishedAt) > new Date() ? "Scheduled" : "Published";
}

export function PostsTab({ token, startNew = false }: { token: string; startNew?: boolean }) {
  const [posts, setPosts] = useState<PostSummary[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "unauthorized" | "error">("loading");
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<string | null | undefined>(startNew ? null : undefined); // undefined = closed, null = new
  const [campaignOpen, setCampaignOpen] = useState(false);

  const load = useCallback(async () => {
    const res = await adminListPosts({ data: { token } });
    if (res.ok) {
      setPosts(res.data);
      setStatus("ready");
    } else setStatus(res.error === "unauthorized" ? "unauthorized" : "error");
  }, [token]);

  useEffect(() => { load(); }, [load]);

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts.filter(
      (p) => (filter === "All" || postState(p) === filter) && (!q || p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)),
    );
  }, [posts, filter, search]);

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: posts.length, Published: 0, Scheduled: 0, Drafts: 0 };
    posts.forEach((p) => { c[postState(p)]++; });
    return c;
  }, [posts]);

  const remove = async (p: PostSummary) => {
    if (!confirm(`Delete "${p.title}"? This cannot be undone.`)) return;
    const res = await adminDeletePost({ data: { token, id: p.id } });
    if (res.ok) setPosts((prev) => prev.filter((x) => x.id !== p.id));
    else alert(res.error);
  };

  if (status === "unauthorized") {
    return (
      <div>
        <h1 className="text-2xl font-bold mb-8">News & Blog</h1>
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-500">
          Sign in with the server admin token (ADMIN_TOKEN) to manage News & Blog posts.
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">News & Blog</h1>
        <button onClick={() => setEditing(null)} className="inline-flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors">
          <Plus className="h-4 w-4" /> Add New Post
        </button>
      </div>

      <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center">
        <img src={resolveImage(DEFAULT_CAMPAIGN.listing.image)} alt="" className="h-20 w-32 shrink-0 rounded-lg object-cover bg-slate-100" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-green-700">
            <Megaphone className="h-3.5 w-3.5" /> Featured campaign page
          </div>
          <div className="mt-1 font-semibold text-slate-900">20 Million Women Voters Drive</div>
          <p className="text-sm text-slate-500">Pinned at the top of News & Blog. Edit its text, speakers, photos and TV &amp; radio reports.</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <a href={`/news/${CAMPAIGN_SLUG}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold hover:bg-slate-50">
            <ExternalLink className="h-4 w-4" /> View
          </a>
          <button onClick={() => setCampaignOpen(true)} className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary/90">
            <Pencil className="h-4 w-4" /> Edit page
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 mb-6">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${filter === f ? "bg-primary text-white" : "bg-white border border-slate-200 text-slate-600 hover:border-primary/50"}`}>
              {f} <span className="opacity-70">({counts[f] ?? 0})</span>
            </button>
          ))}
        </div>
        <div className="relative flex-1 max-w-sm ml-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search posts…" className="w-full h-10 pl-10 pr-4 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
        </div>
      </div>

      {status === "error" && <p className="mb-4 text-sm text-red-600">Couldn't load posts. Please refresh.</p>}

      <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="text-left px-6 py-4 font-semibold text-slate-600">Title</th>
              <th className="text-left px-6 py-4 font-semibold text-slate-600">Category</th>
              <th className="text-left px-6 py-4 font-semibold text-slate-600">Status</th>
              <th className="text-left px-6 py-4 font-semibold text-slate-600">Date</th>
              <th className="text-right px-6 py-4 font-semibold text-slate-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {visible.map((p) => {
              const st = postState(p);
              return (
                <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-3">
                    <button onClick={() => setEditing(p.id)} className="flex items-center gap-3 text-left">
                      {p.featuredImage ? (
                        <img src={p.featuredImage} alt="" className="h-10 w-14 rounded-md object-cover bg-slate-100 shrink-0" />
                      ) : (
                        <span className="flex h-10 w-14 items-center justify-center rounded-md bg-slate-100 shrink-0"><FileText className="h-4 w-4 text-slate-400" /></span>
                      )}
                      <span className="font-medium hover:text-primary line-clamp-2">{p.title}</span>
                    </button>
                  </td>
                  <td className="px-6 py-3">{p.category ? <span className="px-2.5 py-1 bg-gold/10 text-gold text-xs font-semibold rounded-full">{p.category}</span> : <span className="text-slate-400">—</span>}</td>
                  <td className="px-6 py-3">
                    <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${st === "Published" ? "bg-green-50 text-green-700" : st === "Scheduled" ? "bg-blue-50 text-blue-700" : "bg-slate-100 text-slate-600"}`}>
                      {st === "Drafts" ? "Draft" : st}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-slate-500 whitespace-nowrap">
                    {new Date(p.publishedAt ?? p.updatedAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                  </td>
                  <td className="px-6 py-3 text-right whitespace-nowrap">
                    {st === "Published" && (
                      <a href={`/news/${p.slug}`} target="_blank" rel="noreferrer" title="View" className="inline-flex p-2 hover:bg-slate-100 rounded-lg"><ExternalLink className="h-4 w-4 text-slate-500" /></a>
                    )}
                    <button onClick={() => setEditing(p.id)} title="Edit" className="p-2 hover:bg-slate-100 rounded-lg"><Pencil className="h-4 w-4 text-slate-500" /></button>
                    <button onClick={() => remove(p)} title="Delete" className="p-2 hover:bg-red-50 rounded-lg"><Trash2 className="h-4 w-4 text-red-500" /></button>
                  </td>
                </tr>
              );
            })}
            {status === "loading" && <tr><td colSpan={5} className="px-6 py-12 text-center text-slate-400">Loading…</td></tr>}
            {status !== "loading" && visible.length === 0 && (
              <tr><td colSpan={5} className="px-6 py-12 text-center text-slate-400">{posts.length ? "No posts match." : "No posts yet. Click “Add New Post” to write your first one."}</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {campaignOpen && <CampaignEditor token={token} onClose={() => setCampaignOpen(false)} />}

      {editing !== undefined && (
        <PostEditor
          token={token}
          postId={editing}
          categories={posts.map((p) => p.category)}
          onClose={() => { setEditing(undefined); load(); }}
          onSaved={load}
        />
      )}
    </div>
  );
}
