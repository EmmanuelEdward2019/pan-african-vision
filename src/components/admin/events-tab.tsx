import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, CalendarDays, ExternalLink, ImagePlus, LayoutTemplate, Loader2, MapPin, Pencil, Plus, Star, Trash2, Upload, X,
} from "lucide-react";

import { adminDeleteEvent, adminGetEvent, adminListEvents, adminSaveEvent } from "@/lib/api/cms.functions";
import { ACCEPT_ATTR, uploadImage } from "@/lib/image-upload";
import { MediaLibraryModal } from "./media-library";
import { RichTextField } from "./rich-text-field";
import { FileField, GalleryFields } from "./form-blocks";
import { EventsPageEditor } from "./events-page-editor";

type GalleryImage = { url: string; alt: string };

type EventRecord = {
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
  dateLabel: string;
  highlightsTitle: string;
  highlights: GalleryImage[];
  attachmentUrl: string;
  attachmentLabel: string;
};

function eventState(e: EventRecord) {
  if (e.status === "draft") return "Draft";
  return new Date(e.endsAt ?? e.startsAt) >= new Date() ? "Upcoming" : "Past";
}

function formatDate(iso: string, label?: string) {
  if (label) return label;
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

const FILTERS = ["All", "Upcoming", "Past", "Draft"] as const;

export function EventsTab({ token }: { token: string }) {
  const [events, setEvents] = useState<EventRecord[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "unauthorized" | "error">("loading");
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [editing, setEditing] = useState<string | null | undefined>(undefined);
  const [pageSettingsOpen, setPageSettingsOpen] = useState(false);

  const load = useCallback(async () => {
    const res = await adminListEvents({ data: { token } });
    if (res.ok) {
      setEvents(res.data);
      setStatus("ready");
    } else setStatus(res.error === "unauthorized" ? "unauthorized" : "error");
  }, [token]);

  useEffect(() => { load(); }, [load]);

  const visible = useMemo(() => events.filter((e) => filter === "All" || eventState(e) === filter), [events, filter]);

  const remove = async (e: EventRecord) => {
    if (!confirm(`Delete "${e.title}"? This cannot be undone.`)) return;
    const res = await adminDeleteEvent({ data: { token, id: e.id } });
    if (res.ok) setEvents((prev) => prev.filter((x) => x.id !== e.id));
    else alert(res.error);
  };

  if (status === "unauthorized") {
    return (
      <div>
        <h1 className="text-2xl font-bold mb-8">Events</h1>
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-500">Your session has expired. Please sign in again.</div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-2xl font-bold">Events</h1>
        <button onClick={() => setEditing(null)} className="inline-flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-primary/90">
          <Plus className="h-4 w-4" /> Add New Event
        </button>
      </div>
      <p className="text-sm text-slate-500 mb-6">
        Published events appear on the public Events page. The featured upcoming event (or the next one) is shown at the top with a countdown.
      </p>

      <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10"><LayoutTemplate className="h-5 w-5 text-primary" /></span>
        <div className="min-w-0 flex-1">
          <div className="font-semibold text-slate-900">Events page settings</div>
          <p className="text-sm text-slate-500">Default banner and flyer (shown when no upcoming event is featured), past-events heading and the “Moments of impact” photo carousel.</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <a href="/events" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold hover:bg-slate-50"><ExternalLink className="h-4 w-4" /> View</a>
          <button onClick={() => setPageSettingsOpen(true)} className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary/90"><Pencil className="h-4 w-4" /> Edit</button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {FILTERS.map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${filter === f ? "bg-primary text-white" : "bg-white border border-slate-200 text-slate-600 hover:border-primary/50"}`}>
            {f}
          </button>
        ))}
      </div>

      {status === "error" && <p className="mb-4 text-sm text-red-600">Couldn't load events. Please refresh.</p>}

      <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="text-left px-6 py-4 font-semibold text-slate-600">Event</th>
              <th className="text-left px-6 py-4 font-semibold text-slate-600">Date</th>
              <th className="text-left px-6 py-4 font-semibold text-slate-600">Location</th>
              <th className="text-left px-6 py-4 font-semibold text-slate-600">Status</th>
              <th className="text-right px-6 py-4 font-semibold text-slate-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {visible.map((e) => {
              const st = eventState(e);
              return (
                <tr key={e.id} className="hover:bg-slate-50">
                  <td className="px-6 py-3">
                    <button onClick={() => setEditing(e.id)} className="flex items-center gap-3 text-left">
                      {e.coverImage ? (
                        <img src={e.coverImage} alt="" className="h-10 w-14 rounded-md object-cover bg-slate-100 shrink-0" />
                      ) : (
                        <span className="flex h-10 w-14 items-center justify-center rounded-md bg-slate-100 shrink-0"><CalendarDays className="h-4 w-4 text-slate-400" /></span>
                      )}
                      <span className="font-medium hover:text-primary line-clamp-2">{e.title}</span>
                    </button>
                  </td>
                  <td className="px-6 py-3 text-slate-500 whitespace-nowrap">{formatDate(e.startsAt, e.dateLabel)}</td>
                  <td className="px-6 py-3 text-slate-500">{e.location || "—"}</td>
                  <td className="px-6 py-3 whitespace-nowrap">
                    <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${st === "Upcoming" ? "bg-green-50 text-green-700" : st === "Past" ? "bg-slate-100 text-slate-600" : "bg-amber-50 text-amber-700"}`}>{st}</span>
                    {e.featured && st === "Upcoming" && <span className="ml-2 inline-flex items-center gap-1 text-xs font-semibold text-gold"><Star className="h-3.5 w-3.5 fill-current" /> Featured</span>}
                  </td>
                  <td className="px-6 py-3 text-right whitespace-nowrap">
                    {e.status === "published" && (
                      <a href={`/events#${e.slug}`} target="_blank" rel="noreferrer" title="View" className="inline-flex p-2 hover:bg-slate-100 rounded-lg"><ExternalLink className="h-4 w-4 text-slate-500" /></a>
                    )}
                    <button onClick={() => setEditing(e.id)} title="Edit" className="p-2 hover:bg-slate-100 rounded-lg"><Pencil className="h-4 w-4 text-slate-500" /></button>
                    <button onClick={() => remove(e)} title="Delete" className="p-2 hover:bg-red-50 rounded-lg"><Trash2 className="h-4 w-4 text-red-500" /></button>
                  </td>
                </tr>
              );
            })}
            {status === "loading" && <tr><td colSpan={5} className="px-6 py-12 text-center text-slate-400">Loading…</td></tr>}
            {status !== "loading" && visible.length === 0 && (
              <tr><td colSpan={5} className="px-6 py-12 text-center text-slate-400">{events.length ? "No events match." : "No events yet. Click “Add New Event” to create one."}</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {pageSettingsOpen && <EventsPageEditor token={token} onClose={() => setPageSettingsOpen(false)} />}

      {editing !== undefined && (
        <EventEditor token={token} eventId={editing} onClose={() => { setEditing(undefined); load(); }} onSaved={load} />
      )}
    </div>
  );
}

// ─── Editor ───

type Draft = Omit<EventRecord, "id" | "slug"> & { id?: string; slug?: string };

const EMPTY: Draft = {
  title: "", theme: "", summary: "", contentHtml: "", location: "", startsAt: "", endsAt: null,
  coverImage: "", coverImageAlt: "", gallery: [], registrationUrl: "", featured: false, status: "draft",
  dateLabel: "", highlightsTitle: "", highlights: [], attachmentUrl: "", attachmentLabel: "",
};

function toLocalInput(iso: string | null) {
  if (!iso) return "";
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

const fieldClass = "w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary";
const labelClass = "block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1";

function EventEditor({ token, eventId, onClose, onSaved }: {
  token: string; eventId: string | null; onClose: () => void; onSaved: () => void;
}) {
  const [d, setD] = useState<Draft>(EMPTY);
  const [loading, setLoading] = useState(!!eventId);
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [notice, setNotice] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [libraryFor, setLibraryFor] = useState<null | "cover" | "gallery">(null);
  const [uploading, setUploading] = useState<null | "cover" | "gallery">(null);
  const coverInput = useRef<HTMLInputElement>(null);
  const galleryInput = useRef<HTMLInputElement>(null);

  const update = (patch: Partial<Draft>) => { setD((s) => ({ ...s, ...patch })); setDirty(true); };

  useEffect(() => {
    if (!eventId) return;
    adminGetEvent({ data: { token, id: eventId } }).then((res) => {
      if (res.ok) setD(res.data);
      else setNotice({ kind: "error", text: res.error });
      setLoading(false);
    });
  }, [eventId, token]);

  useEffect(() => {
    if (!dirty) return;
    const h = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  const close = () => {
    if (dirty && !confirm("You have unsaved changes. Leave without saving?")) return;
    onClose();
  };

  const save = async (status: "draft" | "published") => {
    if (!d.title.trim()) return setNotice({ kind: "error", text: "Add a title." });
    if (!d.startsAt) return setNotice({ kind: "error", text: "Set the start date and time." });
    setSaving(true);
    setNotice(null);
    const res = await adminSaveEvent({
      data: {
        token,
        event: {
          id: d.id, title: d.title, theme: d.theme, summary: d.summary, contentHtml: d.contentHtml,
          location: d.location, startsAt: d.startsAt, endsAt: d.endsAt, coverImage: d.coverImage,
          coverImageAlt: d.coverImageAlt, gallery: d.gallery, registrationUrl: d.registrationUrl.trim(),
          featured: d.featured, status,
          dateLabel: d.dateLabel, highlightsTitle: d.highlightsTitle, highlights: d.highlights,
          attachmentUrl: d.attachmentUrl.trim(), attachmentLabel: d.attachmentLabel,
        },
      },
    });
    setSaving(false);
    if (!res.ok) return setNotice({ kind: "error", text: res.error });
    setD(res.data);
    setDirty(false);
    setNotice({ kind: "ok", text: status === "published" ? "Event published." : "Draft saved." });
    onSaved();
  };

  const uploadTo = async (target: "cover" | "gallery", files: File[]) => {
    setUploading(target);
    try {
      for (const f of files) {
        const item = await uploadImage(f, token);
        if (target === "cover") update({ coverImage: item.url });
        else setD((s) => ({ ...s, gallery: [...s.gallery, { url: item.url, alt: item.alt }] }));
        setDirty(true);
      }
    } catch (e) {
      setNotice({ kind: "error", text: e instanceof Error ? e.message : "Upload failed" });
    } finally {
      setUploading(null);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex flex-col bg-slate-100">
      <header className="flex h-16 shrink-0 items-center gap-3 border-b border-slate-200 bg-white px-4">
        <button type="button" onClick={close} className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">
          <ArrowLeft className="h-4 w-4" /> Events
        </button>
        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${d.status === "published" ? "bg-green-50 text-green-700" : "bg-slate-100 text-slate-600"}`}>
          {d.status === "published" ? "Published" : "Draft"}
        </span>
        {dirty && <span className="text-xs text-slate-400">Unsaved changes</span>}
        <div className="ml-auto flex items-center gap-2">
          {notice && <span className={`hidden md:inline text-sm ${notice.kind === "ok" ? "text-green-700" : "text-red-600"}`}>{notice.text}</span>}
          <button type="button" disabled={saving} onClick={() => save("draft")} className="rounded-lg px-4 py-2 text-sm font-semibold text-primary hover:bg-primary/5 disabled:opacity-50">
            {d.status === "published" ? "Switch to draft" : "Save draft"}
          </button>
          <button type="button" disabled={saving} onClick={() => save("published")} className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-white hover:bg-primary/90 disabled:opacity-60">
            {saving && <Loader2 className="h-4 w-4 animate-spin" />} {d.status === "published" ? "Update" : "Publish"}
          </button>
        </div>
      </header>
      {notice && <div className={`md:hidden px-4 py-2 text-sm ${notice.kind === "ok" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>{notice.text}</div>}

      {loading ? (
        <div className="flex flex-1 items-center justify-center text-slate-400"><Loader2 className="h-6 w-6 animate-spin" /></div>
      ) : (
        <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
          <main className="min-w-0 flex-1 overflow-y-auto">
            <div className="mx-auto max-w-3xl space-y-6 px-6 py-8">
              <textarea
                value={d.title}
                onChange={(e) => update({ title: e.target.value.replace(/\n/g, " ") })}
                placeholder="Event title"
                rows={1}
                className="w-full resize-none bg-transparent font-display text-4xl leading-tight text-slate-900 placeholder:text-slate-300 focus:outline-none [field-sizing:content]"
              />
              <div>
                <label className={labelClass}>Theme</label>
                <input value={d.theme} onChange={(e) => update({ theme: e.target.value })} placeholder="e.g. Empowering women to lead" className={fieldClass} />
              </div>
              <div>
                <label className={labelClass}>Short summary</label>
                <textarea value={d.summary} onChange={(e) => update({ summary: e.target.value })} rows={2} maxLength={600} placeholder="One or two sentences shown on the event card" className={fieldClass} />
              </div>
              <div>
                <label className={labelClass}>Full description</label>
                {!loading && (
                  <RichTextField token={token} initialHtml={d.contentHtml} onChange={(html) => update({ contentHtml: html })} />
                )}
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className={labelClass}>Photo gallery ({d.gallery.length})</label>
                  <div className="flex gap-2">
                    <button type="button" disabled={uploading === "gallery"} onClick={() => galleryInput.current?.click()} className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-white hover:bg-primary/90 disabled:opacity-60">
                      {uploading === "gallery" ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />} Upload photos
                    </button>
                    <button type="button" onClick={() => setLibraryFor("gallery")} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold hover:bg-slate-50">
                      <ImagePlus className="h-3.5 w-3.5" /> From library
                    </button>
                  </div>
                  <input ref={galleryInput} type="file" accept={ACCEPT_ATTR} multiple hidden onChange={(e) => { const f = Array.from(e.target.files ?? []); e.target.value = ""; if (f.length) uploadTo("gallery", f); }} />
                </div>
                {d.gallery.length === 0 ? (
                  <p className="rounded-xl border-2 border-dashed border-slate-200 bg-white p-6 text-center text-sm text-slate-400">No photos yet. Upload several at once.</p>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                    {d.gallery.map((g, i) => (
                      <div key={`${g.url}-${i}`} className="rounded-xl border border-slate-200 bg-white p-2">
                        <div className="relative">
                          <img src={g.url} alt={g.alt} className="aspect-square w-full rounded-lg object-cover bg-slate-100" />
                          <button type="button" onClick={() => update({ gallery: d.gallery.filter((_, j) => j !== i) })} aria-label="Remove photo" className="absolute right-1.5 top-1.5 rounded-full bg-white/90 p-1 text-red-600 shadow hover:bg-white">
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <input
                          value={g.alt}
                          onChange={(e) => update({ gallery: d.gallery.map((x, j) => (j === i ? { ...x, alt: e.target.value } : x)) })}
                          placeholder="Caption / alt text"
                          className="mt-2 w-full rounded-md border border-slate-200 px-2 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-primary"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className={labelClass}>Highlighted photos (optional)</label>
                <p className="mb-2 text-xs text-slate-400">A separate photo set shown above the gallery, e.g. awardees or speakers.</p>
                <input value={d.highlightsTitle} onChange={(e) => update({ highlightsTitle: e.target.value })} placeholder="Section title, e.g. Meet the Awardees" className={`${fieldClass} mb-3`} />
                <GalleryFields
                  token={token}
                  items={d.highlights.map((h) => ({ src: h.url, alt: h.alt }))}
                  onChange={(v) => update({ highlights: v.map((x) => ({ url: x.src, alt: x.alt })) })}
                  showTall={false}
                  firstLarge={false}
                />
              </div>
            </div>
          </main>

          <aside className="w-full shrink-0 overflow-y-auto border-t border-slate-200 bg-white lg:w-[340px] lg:border-l lg:border-t-0">
            <div className="space-y-5 p-5">
              <label className="flex items-start gap-3 rounded-xl border border-slate-200 p-3 cursor-pointer">
                <input type="checkbox" checked={d.featured} onChange={(e) => update({ featured: e.target.checked })} className="mt-0.5 h-4 w-4 accent-[var(--primary)]" />
                <span>
                  <span className="flex items-center gap-1.5 text-sm font-semibold"><Star className="h-4 w-4 text-gold" /> Featured event</span>
                  <span className="block text-xs text-slate-500 mt-0.5">Show at the top of the Events page with a countdown (while it's upcoming).</span>
                </span>
              </label>

              <div>
                <label className={labelClass}>Starts</label>
                <input type="datetime-local" value={toLocalInput(d.startsAt || null)} onChange={(e) => update({ startsAt: e.target.value ? new Date(e.target.value).toISOString() : "" })} className={fieldClass} />
              </div>
              <div>
                <label className={labelClass}>Ends (optional)</label>
                <input type="datetime-local" value={toLocalInput(d.endsAt)} onChange={(e) => update({ endsAt: e.target.value ? new Date(e.target.value).toISOString() : null })} className={fieldClass} />
              </div>
              <div>
                <label className={labelClass}>Date shown on the site (optional)</label>
                <input value={d.dateLabel} onChange={(e) => update({ dateLabel: e.target.value })} placeholder="e.g. 2009 or March 2024" className={fieldClass} />
                <p className="mt-1 text-xs text-slate-400">Use when the exact day is unknown. The start date still sets the order.</p>
              </div>
              <div>
                <label className={labelClass}>Location</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input value={d.location} onChange={(e) => update({ location: e.target.value })} placeholder="Venue, City, Country" className={`${fieldClass} pl-9`} />
                </div>
              </div>

              <div>
                <label className={labelClass}>Cover image / flyer</label>
                {d.coverImage ? (
                  <div className="space-y-2">
                    <img src={d.coverImage} alt={d.coverImageAlt} className="w-full rounded-lg bg-slate-100 object-contain max-h-64" />
                    <div className="flex gap-2">
                      <button type="button" onClick={() => setLibraryFor("cover")} className="flex-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold hover:bg-slate-50">Replace</button>
                      <button type="button" onClick={() => update({ coverImage: "", coverImageAlt: "" })} className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50">Remove</button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <button type="button" disabled={uploading === "cover"} onClick={() => coverInput.current?.click()} className="flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-slate-200 bg-slate-50 text-sm text-slate-500 hover:border-gold hover:text-gold">
                      {uploading === "cover" ? <Loader2 className="h-6 w-6 animate-spin" /> : <Upload className="h-6 w-6" />}
                      {uploading === "cover" ? "Uploading…" : "Upload from device"}
                    </button>
                    <button type="button" onClick={() => setLibraryFor("cover")} className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold hover:bg-slate-50">Choose from media library</button>
                  </div>
                )}
                <input ref={coverInput} type="file" accept={ACCEPT_ATTR} hidden onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ""; if (f) uploadTo("cover", [f]); }} />
                <input value={d.coverImageAlt} onChange={(e) => update({ coverImageAlt: e.target.value })} placeholder="Alt text (describe the image)" className={`${fieldClass} mt-2`} />
              </div>

              <div>
                <label className={labelClass}>Registration / RSVP link (optional)</label>
                <input value={d.registrationUrl} onChange={(e) => update({ registrationUrl: e.target.value })} placeholder="https://…" className={fieldClass} />
                <p className="mt-1 text-xs text-slate-400">Shows a “Register to attend” button on upcoming events.</p>
              </div>

              <div>
                <label className={labelClass}>Downloadable file (optional)</label>
                <FileField token={token} kind="pdf" value={d.attachmentUrl} onChange={(v) => update({ attachmentUrl: v })} />
                <input value={d.attachmentLabel} onChange={(e) => update({ attachmentLabel: e.target.value })} placeholder="Button text, e.g. Download Program" className={`${fieldClass} mt-2`} />
              </div>
            </div>
          </aside>
        </div>
      )}

      <MediaLibraryModal
        token={token}
        open={libraryFor !== null}
        onClose={() => setLibraryFor(null)}
        title={libraryFor === "cover" ? "Choose cover image" : "Add photos to gallery"}
        selectLabel={libraryFor === "cover" ? "Set cover image" : "Add to gallery"}
        onSelect={(m) => {
          if (libraryFor === "cover") update({ coverImage: m.url, coverImageAlt: m.alt || d.coverImageAlt });
          else update({ gallery: [...d.gallery, { url: m.url, alt: m.alt }] });
        }}
      />
    </div>
  );
}
