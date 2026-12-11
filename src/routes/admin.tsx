import { createFileRoute } from "@tanstack/react-router";
import { Fragment, useState, useEffect, useMemo } from "react";
import {
  seedIfNeeded, authenticate, isSuperAdmin,
  getEvents, saveEvent, deleteEvent,
  getTokens, addToken, removeToken,
  type EventItem, type Submission,
} from "@/lib/admin-store";
import { getAdminDonations, getAdminSubmissions, verifyAdminToken } from "@/lib/api/admin.functions";
import { adminSetSubmissionStatus } from "@/lib/api/cms.functions";
import { downloadCsv } from "@/lib/csv";
import { OverviewTab } from "@/components/admin/overview-tab";
import { PostsTab } from "@/components/admin/posts-tab";
import { MediaGrid } from "@/components/admin/media-library";
import {
  Search, Plus, Pencil, Trash2, LogOut, FileText, CalendarDays,
  Inbox, Heart, Settings, ChevronLeft, ChevronRight, X, Key, Copy, Check, RefreshCw,
  LayoutDashboard, Images, Download, CheckCircle2, Circle, ExternalLink,
} from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin — Pan African Women Projects" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});

// ─── Main Admin Page ───

function AdminPage() {
  const [token, setToken] = useState("");
  const [session, setSession] = useState<{ valid: boolean; isSuperAdmin: boolean } | null>(null);
  const [inputToken, setInputToken] = useState("");
  const [error, setError] = useState("");

  // Local tokens work as before; the server-held ADMIN_TOKEN signs in as
  // super admin and is the only token that can read donation records.
  const resolveSession = async (t: string) => {
    const local = authenticate(t);
    if (local.valid) return local;
    try {
      const { valid } = await verifyAdminToken({ data: { token: t } });
      return { valid, isSuperAdmin: valid };
    } catch {
      return { valid: false, isSuperAdmin: false };
    }
  };

  useEffect(() => {
    seedIfNeeded();
    const saved = sessionStorage.getItem("pawp_admin_session");
    if (saved) {
      resolveSession(saved).then((auth) => {
        if (auth.valid) { setToken(saved); setSession(auth); }
      });
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const t = inputToken.trim();
    const auth = await resolveSession(t);
    if (auth.valid) {
      setToken(t);
      setSession(auth);
      sessionStorage.setItem("pawp_admin_session", t);
      setError("");
    } else {
      setError("Invalid access token. Please try again.");
    }
  };

  const handleLogout = () => {
    setToken("");
    setSession(null);
    sessionStorage.removeItem("pawp_admin_session");
  };

  if (!session?.valid) {
    return <LoginScreen inputToken={inputToken} setInputToken={setInputToken} error={error} onSubmit={handleLogin} />;
  }

  return <Dashboard token={token} session={session} onLogout={handleLogout} />;
}

// ─── Login Screen ───

function LoginScreen({ inputToken, setInputToken, error, onSubmit }: {
  inputToken: string; setInputToken: (v: string) => void; error: string; onSubmit: (e: React.FormEvent) => void;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gold/20 mb-4">
            <Key className="h-8 w-8 text-gold" />
          </div>
          <h1 className="text-3xl font-bold text-white">PAWP Admin</h1>
          <p className="text-slate-400 mt-2">Enter your access token to continue</p>
        </div>
        <form onSubmit={onSubmit} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 space-y-6">
          <div>
            <label className="text-sm font-medium text-slate-300 block mb-2">Access Token</label>
            <input
              type="password"
              value={inputToken}
              onChange={(e) => setInputToken(e.target.value)}
              placeholder="Enter your admin token"
              className="w-full h-12 px-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
              autoFocus
            />
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button type="submit" className="w-full h-12 bg-gold hover:bg-gold/90 text-white font-semibold rounded-xl transition-colors">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}

// ─── Dashboard ───

type Tab = "overview" | "blog" | "media" | "events" | "submissions" | "donations" | "settings";
const TABS: { key: Tab; label: string; icon: typeof FileText; superOnly?: boolean }[] = [
  { key: "overview", label: "Overview", icon: LayoutDashboard },
  { key: "blog", label: "Blog Posts", icon: FileText },
  { key: "media", label: "Media Library", icon: Images },
  { key: "events", label: "Events", icon: CalendarDays },
  { key: "submissions", label: "Submissions", icon: Inbox },
  { key: "donations", label: "Donations", icon: Heart },
  { key: "settings", label: "Settings", icon: Settings, superOnly: true },
];

function Dashboard({ token, session, onLogout }: {
  token: string; session: { valid: boolean; isSuperAdmin: boolean }; onLogout: () => void;
}) {
  const [tab, setTab] = useState<Tab>("overview");
  const [startNewPost, setStartNewPost] = useState(false);
  const goTo = (t: Tab) => { setStartNewPost(false); setTab(t); };
  const visibleTabs = TABS.filter((t) => !t.superOnly || session.isSuperAdmin);

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col shrink-0 fixed inset-y-0 left-0 z-50">
        <div className="p-6 border-b border-white/10">
          <h2 className="text-lg font-bold">PAWP Admin</h2>
          <p className="text-xs text-slate-400 mt-1">{session.isSuperAdmin ? "Super Admin" : "Admin"}</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {visibleTabs.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => goTo(key)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                tab === key ? "bg-gold text-white" : "text-slate-300 hover:bg-white/10"
              }`}
            >
              <Icon className="h-4 w-4" /> {label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-white/10 space-y-1">
          <a href="/" target="_blank" rel="noreferrer" className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-slate-300 hover:bg-white/10 transition-colors">
            <ExternalLink className="h-4 w-4" /> View site
          </a>
          <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-slate-300 hover:bg-white/10 transition-colors">
            <LogOut className="h-4 w-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8">
        {tab === "overview" && <OverviewTab token={token} onNavigate={goTo} onNewPost={() => { setStartNewPost(true); setTab("blog"); }} />}
        {tab === "blog" && <PostsTab token={token} startNew={startNewPost} />}
        {tab === "media" && (
          <div className="flex h-[calc(100vh-4rem)] flex-col">
            <h1 className="text-2xl font-bold mb-6">Media Library</h1>
            <MediaGrid token={token} />
          </div>
        )}
        {tab === "events" && <EventsTab />}
        {tab === "submissions" && <SubmissionsTab token={token} />}
        {tab === "donations" && <DonationsTab token={token} />}
        {tab === "settings" && session.isSuperAdmin && <SettingsTab />}
      </main>
    </div>
  );
}

// ─── Events Tab ───

function EventsTab() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [editing, setEditing] = useState<EventItem | null>(null);
  const [creating, setCreating] = useState(false);

  useEffect(() => { setEvents(getEvents()); }, []);

  const handleSave = (ev: Omit<EventItem, "id"> & { id?: string }) => {
    saveEvent(ev);
    setEvents(getEvents());
    setEditing(null);
    setCreating(false);
  };

  const handleDelete = (id: string) => {
    if (!confirm("Delete this event?")) return;
    deleteEvent(id);
    setEvents(getEvents());
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">Events</h1>
        <button onClick={() => { setCreating(true); setEditing(null); }} className="inline-flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors">
          <Plus className="h-4 w-4" /> New Event
        </button>
      </div>

      {(creating || editing) && (
        <EventForm initial={editing} onSave={handleSave} onCancel={() => { setCreating(false); setEditing(null); }} />
      )}

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="text-left px-6 py-4 font-semibold text-slate-600">Title</th>
              <th className="text-left px-6 py-4 font-semibold text-slate-600">Location</th>
              <th className="text-left px-6 py-4 font-semibold text-slate-600">Date</th>
              <th className="text-right px-6 py-4 font-semibold text-slate-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {events.map((ev) => (
              <tr key={ev.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-medium max-w-xs truncate">{ev.title}</td>
                <td className="px-6 py-4 text-slate-500">{ev.location}</td>
                <td className="px-6 py-4 text-slate-500">{ev.date}</td>
                <td className="px-6 py-4 text-right space-x-2">
                  <button onClick={() => { setEditing(ev); setCreating(false); }} className="p-2 hover:bg-slate-100 rounded-lg transition-colors"><Pencil className="h-4 w-4 text-slate-500" /></button>
                  <button onClick={() => handleDelete(ev.id)} className="p-2 hover:bg-red-50 rounded-lg transition-colors"><Trash2 className="h-4 w-4 text-red-500" /></button>
                </td>
              </tr>
            ))}
            {events.length === 0 && <tr><td colSpan={4} className="px-6 py-12 text-center text-slate-400">No events yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function EventForm({ initial, onSave, onCancel }: {
  initial: EventItem | null; onSave: (e: Omit<EventItem, "id"> & { id?: string }) => void; onCancel: () => void;
}) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [date, setDate] = useState(initial?.date ?? "");
  const [location, setLocation] = useState(initial?.location ?? "");
  const [theme, setTheme] = useState(initial?.theme ?? "");
  const [preview, setPreview] = useState(initial?.preview ?? "");
  const [content, setContent] = useState(initial?.content ?? "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ id: initial?.id, title, date, location, theme, preview, content });
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-8 mb-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold">{initial ? "Edit Event" : "Create New Event"}</h2>
        <button onClick={onCancel} className="p-2 hover:bg-slate-100 rounded-lg"><X className="h-5 w-5" /></button>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-1">Title</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} required className="w-full h-11 px-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-1">Date</label>
            <input value={date} onChange={(e) => setDate(e.target.value)} required className="w-full h-11 px-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-1">Location</label>
            <input value={location} onChange={(e) => setLocation(e.target.value)} required className="w-full h-11 px-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-1">Theme</label>
            <input value={theme} onChange={(e) => setTheme(e.target.value)} required className="w-full h-11 px-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-1">Preview</label>
          <input value={preview} onChange={(e) => setPreview(e.target.value)} required className="w-full h-11 px-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary" />
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-1">Content</label>
          <textarea value={content} onChange={(e) => setContent(e.target.value)} rows={5} required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary resize-y" />
        </div>
        <div className="flex gap-3 pt-2">
          <button type="submit" className="bg-primary text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-primary/90">{initial ? "Update" : "Create"}</button>
          <button type="button" onClick={onCancel} className="border border-slate-200 px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-slate-50">Cancel</button>
        </div>
      </form>
    </div>
  );
}

// ─── Submissions Tab ───

const SUB_FILTERS = ["All", "Contact", "Volunteer", "Member"] as const;
const PAGE_SIZE = 10;

type SubmissionWithStatus = Submission & { status: "new" | "handled" };

function SubmissionsTab({ token }: { token: string }) {
  const [submissions, setSubmissions] = useState<SubmissionWithStatus[]>([]);
  const [statusFilter, setStatusFilter] = useState<"all" | "new" | "handled">("all");
  const [status, setStatus] = useState<"loading" | "ready" | "unauthorized" | "error">("loading");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [filter, setFilter] = useState<typeof SUB_FILTERS[number]>("All");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const load = async () => {
    setStatus("loading");
    try {
      const res = await getAdminSubmissions({ data: { token } });
      if (res.ok) {
        setSubmissions(res.submissions);
        setStatus("ready");
      } else {
        setStatus(res.reason);
      }
    } catch {
      setStatus("error");
    }
  };

  useEffect(() => { load(); }, [token]);

  const filtered = useMemo(() => {
    let data = submissions;
    if (filter !== "All") data = data.filter((s) => s.type === filter.toLowerCase());
    if (statusFilter !== "all") data = data.filter((s) => s.status === statusFilter);
    if (search.trim()) {
      const q = search.toLowerCase();
      data = data.filter((s) => s.name.toLowerCase().includes(q) || s.email.toLowerCase().includes(q));
    }
    return data;
  }, [submissions, filter, statusFilter, search]);

  const toggleHandled = async (s: SubmissionWithStatus) => {
    const next = s.status === "handled" ? "new" : "handled";
    setSubmissions((prev) => prev.map((x) => (x.id === s.id ? { ...x, status: next } : x)));
    const res = await adminSetSubmissionStatus({ data: { token, id: s.id, status: next } });
    if (!res.ok) {
      setSubmissions((prev) => prev.map((x) => (x.id === s.id ? { ...x, status: s.status } : x)));
      alert("Couldn't update the status. Please try again.");
    }
  };

  const exportCsv = () => {
    downloadCsv(
      `pawp-submissions-${new Date().toISOString().slice(0, 10)}.csv`,
      ["Date", "Type", "Status", "Name", "Email", "Phone", "Organization", "Subject", "Region", "Country", "Interests", "Message"],
      filtered.map((s) => [
        new Date(s.date).toLocaleString("en-GB"), s.type, s.status, s.name, s.email,
        s.details.phone, s.details.organization, s.details.subject, s.details.region, s.details.country,
        s.details.interests, s.details.message,
      ]),
    );
  };

  const newCount = submissions.filter((s) => s.status === "new").length;
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  useEffect(() => { setPage(1); }, [filter, statusFilter, search]);

  if (status === "unauthorized") {
    return (
      <div>
        <h1 className="text-2xl font-bold mb-8">Form Submissions</h1>
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-500">
          Form submissions are private. Sign out and sign in with the server admin token (ADMIN_TOKEN) to view them.
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Form Submissions</h1>
          {newCount > 0 && <p className="text-sm text-slate-500 mt-1">{newCount} new submission{newCount === 1 ? "" : "s"} waiting for a response</p>}
        </div>
        <div className="flex gap-2">
          <button onClick={exportCsv} disabled={!filtered.length} className="flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 text-sm hover:bg-white disabled:opacity-40">
            <Download className="h-4 w-4" /> Export CSV
          </button>
          <button onClick={load} className="flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 text-sm hover:bg-white">
            <RefreshCw className={`h-4 w-4 ${status === "loading" ? "animate-spin" : ""}`} /> Refresh
          </button>
        </div>
      </div>
      {status === "error" && <p className="mb-4 text-sm text-red-600">Couldn't load submissions. Please try Refresh.</p>}

      <div className="flex flex-wrap items-center gap-4 mb-6">
        <div className="flex gap-2">
          {SUB_FILTERS.map((f) => (
            <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${filter === f ? "bg-primary text-white" : "bg-white border border-slate-200 text-slate-600 hover:border-primary/50"}`}>
              {f}
            </button>
          ))}
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)} className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm">
          <option value="all">Any status</option>
          <option value="new">New</option>
          <option value="handled">Handled</option>
        </select>
        <div className="relative flex-1 max-w-sm ml-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or email..." className="w-full h-10 pl-10 pr-4 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="text-left px-6 py-4 font-semibold text-slate-600">Type</th>
              <th className="text-left px-6 py-4 font-semibold text-slate-600">Name</th>
              <th className="text-left px-6 py-4 font-semibold text-slate-600">Email</th>
              <th className="text-left px-6 py-4 font-semibold text-slate-600">Date</th>
              <th className="text-left px-6 py-4 font-semibold text-slate-600">Details</th>
              <th className="text-left px-6 py-4 font-semibold text-slate-600">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {paged.map((s) => (
              <Fragment key={s.id}>
              <tr onClick={() => setExpanded(expanded === s.id ? null : s.id)} className="hover:bg-slate-50 transition-colors cursor-pointer">
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${
                    s.type === "contact" ? "bg-blue-50 text-blue-600" :
                    s.type === "volunteer" ? "bg-green-50 text-green-600" :
                    "bg-purple-50 text-purple-600"
                  }`}>{s.type}</span>
                </td>
                <td className="px-6 py-4 font-medium">{s.name}</td>
                <td className="px-6 py-4 text-slate-500">{s.email}</td>
                <td className="px-6 py-4 text-slate-500">{new Date(s.date).toLocaleDateString()}</td>
                <td className="px-6 py-4 text-slate-500 max-w-xs truncate">
                  {Object.entries(s.details).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join(", ")}
                </td>
                <td className="px-6 py-4">
                  <button
                    onClick={(e) => { e.stopPropagation(); toggleHandled(s); }}
                    title={s.status === "handled" ? "Mark as new" : "Mark as handled"}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full whitespace-nowrap ${s.status === "handled" ? "bg-slate-100 text-slate-500" : "bg-gold/15 text-orange-700"}`}
                  >
                    {s.status === "handled" ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Circle className="h-3.5 w-3.5" />}
                    {s.status === "handled" ? "Handled" : "New"}
                  </button>
                </td>
              </tr>
              {expanded === s.id && (
                <tr className="bg-slate-50">
                  <td colSpan={6} className="px-6 py-5">
                    <dl className="grid gap-3 sm:grid-cols-[160px_1fr] text-sm">
                      {Object.entries(s.details).filter(([, v]) => v).map(([k, v]) => (
                        <Fragment key={k}>
                          <dt className="font-semibold capitalize text-slate-600">{k}</dt>
                          <dd className="whitespace-pre-wrap break-words text-slate-700">{v}</dd>
                        </Fragment>
                      ))}
                    </dl>
                    <div className="mt-4 flex flex-wrap gap-4">
                      <a href={`mailto:${s.email}`} onClick={() => s.status === "new" && toggleHandled(s)} className="text-sm font-semibold text-primary hover:underline">Reply to {s.email}</a>
                      {s.details.phone && (
                        <a href={`https://wa.me/${s.details.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="text-sm font-semibold text-green-700 hover:underline">WhatsApp {s.details.phone}</a>
                      )}
                    </div>
                  </td>
                </tr>
              )}
              </Fragment>
            ))}
            {status !== "loading" && paged.length === 0 && <tr><td colSpan={6} className="px-6 py-12 text-center text-slate-400">No submissions found.</td></tr>}
            {status === "loading" && paged.length === 0 && <tr><td colSpan={6} className="px-6 py-12 text-center text-slate-400">Loading…</td></tr>}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-6">
        <p className="text-sm text-slate-500">Showing {((page - 1) * PAGE_SIZE) + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}</p>
        <div className="flex gap-2">
          <button disabled={page <= 1} onClick={() => setPage(page - 1)} className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"><ChevronLeft className="h-4 w-4" /></button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).slice(Math.max(0, page - 3), page + 2).map((p) => (
            <button key={p} onClick={() => setPage(p)} className={`h-9 w-9 rounded-lg text-sm font-medium ${p === page ? "bg-primary text-white" : "border border-slate-200 hover:bg-slate-50"}`}>{p}</button>
          ))}
          <button disabled={page >= totalPages} onClick={() => setPage(page + 1)} className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"><ChevronRight className="h-4 w-4" /></button>
        </div>
      </div>
    </div>
  );
}

// ─── Donations Tab ───

type DonationRecord = {
  reference: string;
  amountKobo: number;
  currency: string;
  email: string;
  donorName: string;
  channel: string | null;
  paidAt: string;
  emailSentAt: string | null;
};

function DonationsTab({ token }: { token: string }) {
  const [donations, setDonations] = useState<DonationRecord[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "unauthorized" | "error">("loading");
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const load = async () => {
    setStatus("loading");
    try {
      const res = await getAdminDonations({ data: { token } });
      if (res.ok) {
        setDonations(res.donations);
        setStatus("ready");
      } else {
        setStatus(res.reason);
      }
    } catch {
      setStatus("error");
    }
  };

  useEffect(() => { load(); }, [token]);

  const allDonations = donations;
  const filteredDonations = useMemo(() => {
    const q = search.trim().toLowerCase();
    return q
      ? allDonations.filter((d) => d.donorName.toLowerCase().includes(q) || d.email.toLowerCase().includes(q) || d.reference.toLowerCase().includes(q))
      : allDonations;
  }, [allDonations, search]);
  useEffect(() => { setPage(1); }, [search]);
  const totalPages = Math.max(1, Math.ceil(filteredDonations.length / PAGE_SIZE));
  const paged = filteredDonations.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const exportCsv = () => {
    downloadCsv(
      `pawp-donations-${new Date().toISOString().slice(0, 10)}.csv`,
      ["Date", "Name", "Email", "Amount", "Currency", "Method", "Reference", "Receipt emailed"],
      filteredDonations.map((d) => [
        new Date(d.paidAt).toLocaleString("en-GB"), d.donorName, d.email, d.amountKobo / 100, d.currency,
        d.channel ?? "", d.reference, d.emailSentAt ? "Yes" : "No",
      ]),
    );
  };
  const totalNgn = donations
    .filter((d) => d.currency === "NGN")
    .reduce((sum, d) => sum + d.amountKobo / 100, 0);
  const naira = (n: number) => `₦${n.toLocaleString("en-NG", { maximumFractionDigits: 2 })}`;

  if (status === "unauthorized") {
    return (
      <div>
        <h1 className="text-2xl font-bold mb-8">Donation Records</h1>
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-500">
          Donation records are private. Sign out and sign in with the server admin token (ADMIN_TOKEN) to view them.
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">Donation Records</h1>
        <div className="flex gap-2">
          <button onClick={exportCsv} disabled={!filteredDonations.length} className="flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 text-sm hover:bg-white disabled:opacity-40">
            <Download className="h-4 w-4" /> Export CSV
          </button>
          <button onClick={load} className="flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 text-sm hover:bg-white">
            <RefreshCw className={`h-4 w-4 ${status === "loading" ? "animate-spin" : ""}`} /> Refresh
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <p className="text-sm text-slate-500">Total raised</p>
          <p className="text-3xl font-bold mt-1">{naira(totalNgn)}</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <p className="text-sm text-slate-500">Donations</p>
          <p className="text-3xl font-bold mt-1">{donations.length.toLocaleString()}</p>
        </div>
      </div>

      {status === "error" && (
        <p className="mb-4 text-sm text-red-600">Couldn't load donations. Please try Refresh.</p>
      )}

      <div className="relative max-w-sm mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name, email or reference…" className="w-full h-10 pl-10 pr-4 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="text-left px-6 py-4 font-semibold text-slate-600">Name</th>
              <th className="text-left px-6 py-4 font-semibold text-slate-600">Email</th>
              <th className="text-left px-6 py-4 font-semibold text-slate-600">Amount</th>
              <th className="text-left px-6 py-4 font-semibold text-slate-600">Method</th>
              <th className="text-left px-6 py-4 font-semibold text-slate-600">Date</th>
              <th className="text-left px-6 py-4 font-semibold text-slate-600">Reference</th>
              <th className="text-left px-6 py-4 font-semibold text-slate-600">Receipt</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {paged.map((d) => (
              <tr key={d.reference} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-medium">{d.donorName || "—"}</td>
                <td className="px-6 py-4 text-slate-500">{d.email}</td>
                <td className="px-6 py-4 font-semibold">{d.currency === "NGN" ? naira(d.amountKobo / 100) : `${d.currency} ${(d.amountKobo / 100).toLocaleString()}`}</td>
                <td className="px-6 py-4 capitalize text-slate-500">{d.channel?.replace(/_/g, " ") ?? "—"}</td>
                <td className="px-6 py-4 text-slate-500">{new Date(d.paidAt).toLocaleString()}</td>
                <td className="px-6 py-4 font-mono text-xs text-slate-500">{d.reference}</td>
                <td className="px-6 py-4">
                  {d.emailSentAt
                    ? <span className="px-2.5 py-1 bg-green-50 text-green-700 text-xs font-semibold rounded-full">Sent</span>
                    : <span className="px-2.5 py-1 bg-slate-100 text-slate-500 text-xs font-semibold rounded-full">Not sent</span>}
                </td>
              </tr>
            ))}
            {status !== "loading" && paged.length === 0 && <tr><td colSpan={7} className="px-6 py-12 text-center text-slate-400">No donations recorded yet.</td></tr>}
            {status === "loading" && paged.length === 0 && <tr><td colSpan={7} className="px-6 py-12 text-center text-slate-400">Loading…</td></tr>}
          </tbody>
        </table>
      </div>

      {filteredDonations.length > PAGE_SIZE && (
        <div className="flex items-center justify-between mt-6">
          <p className="text-sm text-slate-500">Showing {((page - 1) * PAGE_SIZE) + 1}–{Math.min(page * PAGE_SIZE, filteredDonations.length)} of {filteredDonations.length}</p>
          <div className="flex gap-2">
            <button disabled={page <= 1} onClick={() => setPage(page - 1)} className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40"><ChevronLeft className="h-4 w-4" /></button>
            <button disabled={page >= totalPages} onClick={() => setPage(page + 1)} className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40"><ChevronRight className="h-4 w-4" /></button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Settings Tab ───

function SettingsTab() {
  const [tokens, setTokens] = useState<string[]>([]);
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => { setTokens(getTokens()); }, []);

  const handleGenerate = () => {
    const t = addToken();
    setTokens(getTokens());
    setCopied(t);
    setTimeout(() => setCopied(null), 3000);
  };

  const handleRevoke = (t: string) => {
    if (!confirm("Revoke this token? The admin using it will lose access.")) return;
    removeToken(t);
    setTokens(getTokens());
  };

  const copyToClipboard = (t: string) => {
    navigator.clipboard.writeText(t);
    setCopied(t);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-8">Settings & Token Management</h1>

      <div className="bg-white rounded-2xl border border-slate-200 p-8 max-w-2xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold">Access Tokens</h2>
            <p className="text-sm text-slate-500 mt-1">Generate tokens for other admins to access this dashboard.</p>
          </div>
          <button onClick={handleGenerate} className="inline-flex items-center gap-2 bg-gold text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-gold/90 transition-colors">
            <Key className="h-4 w-4" /> Generate Token
          </button>
        </div>

        {tokens.length === 0 ? (
          <p className="text-slate-400 text-sm py-8 text-center">No tokens generated yet.</p>
        ) : (
          <div className="space-y-3">
            {tokens.map((t) => (
              <div key={t} className="flex items-center justify-between bg-slate-50 rounded-xl px-5 py-3">
                <code className="text-sm font-mono text-slate-700">{t}</code>
                <div className="flex gap-2">
                  <button onClick={() => copyToClipboard(t)} className="p-2 hover:bg-slate-200 rounded-lg transition-colors">
                    {copied === t ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4 text-slate-400" />}
                  </button>
                  <button onClick={() => handleRevoke(t)} className="p-2 hover:bg-red-50 rounded-lg transition-colors">
                    <Trash2 className="h-4 w-4 text-red-500" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
