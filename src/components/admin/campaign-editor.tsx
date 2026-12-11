import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowDown, ArrowLeft, ArrowUp, ExternalLink, ImagePlus, Loader2, Plus, RotateCcw, Trash2, Upload, X } from "lucide-react";

import { adminGetCampaign, adminResetCampaign, adminSaveCampaign } from "@/lib/api/campaign.functions";
import {
  ACTIVITY_ICONS,
  CAMPAIGN_SLUG,
  resolveImage,
  youtubeIdFrom,
  type CampaignContent,
  type CampaignMedia,
} from "@/lib/campaign-content";
import { ACCEPT_ATTR, uploadImage } from "@/lib/image-upload";
import { MediaLibraryModal } from "./media-library";
import { RichTextField } from "./rich-text-field";

const fieldClass = "w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary";
const labelClass = "block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1";

const SECTIONS = [
  ["listing", "News page card"],
  ["hero", "Top banner"],
  ["stats", "Numbers & coverage"],
  ["story", "Story"],
  ["speakers", "Speakers"],
  ["media", "TV & radio"],
  ["activities", "Activities"],
  ["gallery", "Photo gallery"],
  ["impact", "Impact & call to action"],
  ["seo", "Search engines"],
] as const;

export function CampaignEditor({ token, onClose }: { token: string; onClose: () => void }) {
  const [c, setC] = useState<CampaignContent | null>(null);
  const [meta, setMeta] = useState<{ updatedAt: string | null; customised: boolean }>({ updatedAt: null, customised: false });
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [editorKey, setEditorKey] = useState(0);

  useEffect(() => {
    adminGetCampaign({ data: { token } }).then((res) => {
      if (res.ok) {
        setC(res.data.content);
        setMeta({ updatedAt: res.data.updatedAt, customised: res.data.customised });
      } else setNotice({ kind: "error", text: res.error === "unauthorized" ? "Your session has expired. Please sign in again." : res.error });
    });
  }, [token]);

  useEffect(() => {
    if (!dirty) return;
    const h = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  const set = <K extends keyof CampaignContent>(key: K, value: CampaignContent[K]) => {
    setC((prev) => (prev ? { ...prev, [key]: value } : prev));
    setDirty(true);
  };

  const close = () => {
    if (dirty && !confirm("You have unsaved changes. Leave without saving?")) return;
    onClose();
  };

  const save = async () => {
    if (!c) return;
    setSaving(true);
    setNotice(null);
    const res = await adminSaveCampaign({ data: { token, content: c } });
    setSaving(false);
    if (!res.ok) return setNotice({ kind: "error", text: res.error.startsWith("[") ? "Some fields are invalid. Check links and required fields." : res.error });
    setC(res.data.content);
    setMeta({ updatedAt: res.data.updatedAt, customised: true });
    setDirty(false);
    setNotice({ kind: "ok", text: "Changes saved — the page is updated." });
  };

  const reset = async () => {
    if (!confirm("Discard all edits and restore the original page content?")) return;
    const res = await adminResetCampaign({ data: { token } });
    if (!res.ok) return setNotice({ kind: "error", text: res.error });
    setC(res.data.content);
    setMeta({ updatedAt: null, customised: false });
    setDirty(false);
    setEditorKey((k) => k + 1);
    setNotice({ kind: "ok", text: "Original content restored." });
  };

  return (
    <div className="fixed inset-0 z-[60] flex flex-col bg-slate-100">
      <header className="flex h-16 shrink-0 items-center gap-3 border-b border-slate-200 bg-white px-4">
        <button type="button" onClick={close} className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">
          <ArrowLeft className="h-4 w-4" /> News & Blog
        </button>
        <span className="hidden sm:inline text-sm font-semibold text-slate-800 truncate">20 Million Women Voters Drive</span>
        {dirty ? <span className="text-xs text-slate-400">Unsaved changes</span> : meta.updatedAt && <span className="hidden md:inline text-xs text-slate-400">Saved {new Date(meta.updatedAt).toLocaleString()}</span>}
        <div className="ml-auto flex items-center gap-2">
          {notice && <span className={`hidden lg:inline text-sm ${notice.kind === "ok" ? "text-green-700" : "text-red-600"}`}>{notice.text}</span>}
          {meta.customised && (
            <button type="button" onClick={reset} title="Restore original content" className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-500 hover:bg-slate-100">
              <RotateCcw className="h-4 w-4" /> <span className="hidden md:inline">Restore original</span>
            </button>
          )}
          <a href={`/news/${CAMPAIGN_SLUG}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold hover:bg-slate-50">
            <ExternalLink className="h-4 w-4" /> View page
          </a>
          <button type="button" disabled={saving || !c} onClick={save} className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-white hover:bg-primary/90 disabled:opacity-60">
            {saving && <Loader2 className="h-4 w-4 animate-spin" />} Save changes
          </button>
        </div>
      </header>
      {notice && <div className={`lg:hidden px-4 py-2 text-sm ${notice.kind === "ok" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>{notice.text}</div>}

      {!c ? (
        <div className="flex flex-1 items-center justify-center text-slate-400">{notice?.kind === "error" ? notice.text : <Loader2 className="h-6 w-6 animate-spin" />}</div>
      ) : (
        <div className="flex min-h-0 flex-1">
          <nav className="hidden w-56 shrink-0 overflow-y-auto border-r border-slate-200 bg-white p-3 md:block">
            {SECTIONS.map(([id, label]) => (
              <a key={id} href={`#cs-${id}`} className="block rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 hover:text-slate-900">
                {label}
              </a>
            ))}
          </nav>
          <main className="min-w-0 flex-1 overflow-y-auto scroll-smooth">
            <div className="mx-auto max-w-3xl space-y-8 px-6 py-8 pb-32">
              <Section id="listing" title="News page card" hint="How the story appears at the top of the News & Blog page.">
                <Field label="Headline"><textarea rows={2} value={c.listing.title} onChange={(e) => set("listing", { ...c.listing, title: e.target.value })} className={fieldClass} /></Field>
                <div className="grid gap-4 sm:grid-cols-3">
                  <Field label="Category"><input value={c.listing.category} onChange={(e) => set("listing", { ...c.listing, category: e.target.value })} className={fieldClass} /></Field>
                  <Field label="Date"><input value={c.listing.date} onChange={(e) => set("listing", { ...c.listing, date: e.target.value })} className={fieldClass} /></Field>
                  <Field label="Location"><input value={c.listing.location} onChange={(e) => set("listing", { ...c.listing, location: e.target.value })} className={fieldClass} /></Field>
                </div>
                <Field label="Summary"><textarea rows={3} value={c.listing.excerpt} onChange={(e) => set("listing", { ...c.listing, excerpt: e.target.value })} className={fieldClass} /></Field>
                <Field label="Card image"><ImageField token={token} value={c.listing.image} onChange={(v) => set("listing", { ...c.listing, image: v })} /></Field>
              </Section>

              <Section id="hero" title="Top banner">
                <Field label="Title"><input value={c.hero.title} onChange={(e) => set("hero", { ...c.hero, title: e.target.value })} className={fieldClass} /></Field>
                <Field label="Label above the title"><input value={c.hero.badge} onChange={(e) => set("hero", { ...c.hero, badge: e.target.value })} className={fieldClass} /></Field>
                <Field label="Introduction"><textarea rows={3} value={c.hero.intro} onChange={(e) => set("hero", { ...c.hero, intro: e.target.value })} className={fieldClass} /></Field>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Location"><input value={c.hero.location} onChange={(e) => set("hero", { ...c.hero, location: e.target.value })} className={fieldClass} /></Field>
                  <Field label="Dates"><input value={c.hero.dates} onChange={(e) => set("hero", { ...c.hero, dates: e.target.value })} className={fieldClass} /></Field>
                </div>
                <Field label="Background photo">
                  <ImageField token={token} value={c.hero.image} onChange={(v) => set("hero", { ...c.hero, image: v })} />
                  <input value={c.hero.imageAlt} onChange={(e) => set("hero", { ...c.hero, imageAlt: e.target.value })} placeholder="Describe the photo" className={`${fieldClass} mt-2`} />
                </Field>
                <Field label="Slogans"><StringList items={c.hero.taglines} onChange={(v) => set("hero", { ...c.hero, taglines: v })} addLabel="Add slogan" /></Field>
              </Section>

              <Section id="stats" title="Numbers & coverage">
                <Field label="Key numbers">
                  <ItemList
                    items={c.stats}
                    onChange={(v) => set("stats", v)}
                    blank={{ value: "", label: "" }}
                    addLabel="Add number"
                    render={(s, update) => (
                      <div className="grid gap-2 sm:grid-cols-[8rem_1fr]">
                        <input value={s.value} onChange={(e) => update({ ...s, value: e.target.value })} placeholder="20M" className={fieldClass} />
                        <input value={s.label} onChange={(e) => update({ ...s, label: e.target.value })} placeholder="What it counts" className={fieldClass} />
                      </div>
                    )}
                  />
                </Field>
                <Field label="Featured on (media outlets)"><StringList items={c.asSeenOn} onChange={(v) => set("asSeenOn", v)} addLabel="Add outlet" /></Field>
                <Field label="Objectives"><StringList items={c.objectives} onChange={(v) => set("objectives", v)} addLabel="Add objective" multiline /></Field>
                <Field label="Coverage text"><textarea rows={2} value={c.coverage.text} onChange={(e) => set("coverage", { ...c.coverage, text: e.target.value })} className={fieldClass} /></Field>
                <Field label="Regions"><StringList items={c.coverage.zones} onChange={(v) => set("coverage", { ...c.coverage, zones: v })} addLabel="Add region" /></Field>
              </Section>

              <Section id="story" title="Story" hint="The first paragraph is shown larger. A quote's last short line is shown as its caption.">
                <RichTextField key={editorKey} token={token} initialHtml={c.storyHtml} onChange={(html) => set("storyHtml", html)} placeholder="Write the story…" />
                <Field label="Photo beside the story">
                  <ImageField token={token} value={c.sideImage.src} onChange={(v) => set("sideImage", { ...c.sideImage, src: v })} />
                  <input value={c.sideImage.alt} onChange={(e) => set("sideImage", { ...c.sideImage, alt: e.target.value })} placeholder="Describe the photo" className={`${fieldClass} mt-2`} />
                </Field>
              </Section>

              <Section id="speakers" title="Speakers">
                <HeadingFields value={c.speakersHeading} onChange={(v) => set("speakersHeading", v)} />
                <ItemList
                  items={c.speakers}
                  onChange={(v) => set("speakers", v)}
                  blank={{ name: "", role: "", image: "" }}
                  addLabel="Add speaker"
                  render={(s, update) => (
                    <div className="grid gap-3 sm:grid-cols-[10rem_1fr]">
                      <ImageField token={token} value={s.image} onChange={(v) => update({ ...s, image: v })} compact />
                      <div className="space-y-2">
                        <input value={s.name} onChange={(e) => update({ ...s, name: e.target.value })} placeholder="Name" className={fieldClass} />
                        <textarea rows={2} value={s.role} onChange={(e) => update({ ...s, role: e.target.value })} placeholder="Title / role" className={fieldClass} />
                      </div>
                    </div>
                  )}
                />
              </Section>

              <Section id="media" title="TV & radio" hint="Add YouTube reports by pasting the link. Existing video and audio files can be retitled, reordered or removed.">
                <HeadingFields value={c.mediaHeading} onChange={(v) => set("mediaHeading", v)} />
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="Button text"><input value={c.mediaLink.label} onChange={(e) => set("mediaLink", { ...c.mediaLink, label: e.target.value })} className={fieldClass} /></Field>
                  <Field label="Button link"><input value={c.mediaLink.url} onChange={(e) => set("mediaLink", { ...c.mediaLink, url: e.target.value })} placeholder="https://… (leave empty to hide)" className={fieldClass} /></Field>
                </div>
                <ItemList<CampaignMedia>
                  items={c.media}
                  onChange={(v) => set("media", v)}
                  blank={{ kind: "youtube", outlet: "", title: "", youtubeId: "" }}
                  addLabel="Add YouTube report"
                  render={(m, update) => <MediaFields item={m} onChange={update} token={token} />}
                />
              </Section>

              <Section id="activities" title="Activities">
                <HeadingFields value={c.activitiesHeading} onChange={(v) => set("activitiesHeading", v)} />
                <ItemList<CampaignContent["activities"][number]>
                  items={c.activities}
                  onChange={(v) => set("activities", v)}
                  blank={{ icon: "megaphone", title: "", text: "" }}
                  addLabel="Add activity"
                  render={(a, update) => (
                    <div className="grid gap-2 sm:grid-cols-[9rem_1fr]">
                      <select value={a.icon} onChange={(e) => update({ ...a, icon: e.target.value as (typeof ACTIVITY_ICONS)[number] })} className={fieldClass} aria-label="Icon">
                        {ACTIVITY_ICONS.map((i) => <option key={i} value={i}>{i.replace("-", " ")}</option>)}
                      </select>
                      <input value={a.title} onChange={(e) => update({ ...a, title: e.target.value })} placeholder="Activity" className={fieldClass} />
                      <textarea rows={2} value={a.text} onChange={(e) => update({ ...a, text: e.target.value })} placeholder="Short description" className={`${fieldClass} sm:col-span-2`} />
                    </div>
                  )}
                />
              </Section>

              <Section id="gallery" title="Photo gallery" hint="The first photo is shown large. Tick “Tall” for portrait photos.">
                <HeadingFields value={c.galleryHeading} onChange={(v) => set("galleryHeading", v)} />
                <GalleryFields token={token} items={c.gallery} onChange={(v) => set("gallery", v)} />
              </Section>

              <Section id="impact" title="Impact & call to action">
                <Field label="Small label"><input value={c.impact.kicker} onChange={(e) => set("impact", { ...c.impact, kicker: e.target.value })} className={fieldClass} /></Field>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="Heading"><input value={c.impact.title} onChange={(e) => set("impact", { ...c.impact, title: e.target.value })} className={fieldClass} /></Field>
                  <Field label="Heading (highlighted part)"><input value={c.impact.highlight} onChange={(e) => set("impact", { ...c.impact, highlight: e.target.value })} className={fieldClass} /></Field>
                </div>
                <Field label="Expected results"><StringList items={c.impact.items} onChange={(v) => set("impact", { ...c.impact, items: v })} addLabel="Add result" multiline /></Field>
                <Field label="Call-to-action heading"><input value={c.cta.title} onChange={(e) => set("cta", { ...c.cta, title: e.target.value })} className={fieldClass} /></Field>
                <Field label="Call-to-action text"><textarea rows={2} value={c.cta.text} onChange={(e) => set("cta", { ...c.cta, text: e.target.value })} className={fieldClass} /></Field>
              </Section>

              <Section id="seo" title="Search engines" hint="Shown in Google results and when the page is shared.">
                <Field label={`SEO title (${c.seo.title.length}/60)`}><input value={c.seo.title} onChange={(e) => set("seo", { ...c.seo, title: e.target.value })} className={fieldClass} /></Field>
                <Field label={`Meta description (${c.seo.description.length}/160)`}><textarea rows={3} value={c.seo.description} onChange={(e) => set("seo", { ...c.seo, description: e.target.value })} className={fieldClass} /></Field>
              </Section>
            </div>
          </main>
        </div>
      )}
    </div>
  );
}

// ─── Building blocks ───

function Section({ id, title, hint, children }: { id: string; title: string; hint?: string; children: ReactNode }) {
  return (
    <section id={`cs-${id}`} className="scroll-mt-6 rounded-2xl border border-slate-200 bg-white p-6">
      <h2 className="text-lg font-bold text-slate-900">{title}</h2>
      {hint && <p className="mt-1 text-sm text-slate-500">{hint}</p>}
      <div className="mt-5 space-y-4">{children}</div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <label className={labelClass}>{label}</label>
      {children}
    </div>
  );
}

function HeadingFields({ value, onChange }: { value: { kicker: string; title: string }; onChange: (v: { kicker: string; title: string }) => void }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Field label="Small label"><input value={value.kicker} onChange={(e) => onChange({ ...value, kicker: e.target.value })} className={fieldClass} /></Field>
      <Field label="Section heading"><input value={value.title} onChange={(e) => onChange({ ...value, title: e.target.value })} className={fieldClass} /></Field>
    </div>
  );
}

function RowControls({ index, count, onMove, onRemove }: { index: number; count: number; onMove: (to: number) => void; onRemove: () => void }) {
  const btn = "rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-30 disabled:hover:bg-transparent";
  return (
    <div className="flex shrink-0 flex-col gap-0.5">
      <button type="button" className={btn} disabled={index === 0} onClick={() => onMove(index - 1)} aria-label="Move up"><ArrowUp className="h-4 w-4" /></button>
      <button type="button" className={btn} disabled={index === count - 1} onClick={() => onMove(index + 1)} aria-label="Move down"><ArrowDown className="h-4 w-4" /></button>
      <button type="button" className={`${btn} hover:!text-red-600`} onClick={onRemove} aria-label="Remove"><Trash2 className="h-4 w-4" /></button>
    </div>
  );
}

function move<T>(arr: T[], from: number, to: number) {
  const next = [...arr];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

function ItemList<T>({ items, onChange, render, blank, addLabel }: {
  items: T[]; onChange: (v: T[]) => void; render: (item: T, update: (v: T) => void, index: number) => ReactNode; blank: T; addLabel: string;
}) {
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={i} className="flex gap-3 rounded-xl border border-slate-200 bg-slate-50/60 p-3">
          <div className="min-w-0 flex-1">{render(item, (v) => onChange(items.map((x, j) => (j === i ? v : x))), i)}</div>
          <RowControls index={i} count={items.length} onMove={(to) => onChange(move(items, i, to))} onRemove={() => onChange(items.filter((_, j) => j !== i))} />
        </div>
      ))}
      <button type="button" onClick={() => onChange([...items, structuredClone(blank)])} className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-slate-300 px-3 py-2 text-sm font-semibold text-slate-600 hover:border-primary hover:text-primary">
        <Plus className="h-4 w-4" /> {addLabel}
      </button>
    </div>
  );
}

function StringList({ items, onChange, addLabel, multiline = false }: { items: string[]; onChange: (v: string[]) => void; addLabel: string; multiline?: boolean }) {
  return (
    <div className="space-y-2">
      {items.map((v, i) => (
        <div key={i} className="flex items-start gap-2">
          {multiline ? (
            <textarea rows={2} value={v} onChange={(e) => onChange(items.map((x, j) => (j === i ? e.target.value : x)))} className={fieldClass} />
          ) : (
            <input value={v} onChange={(e) => onChange(items.map((x, j) => (j === i ? e.target.value : x)))} className={fieldClass} />
          )}
          <div className="flex shrink-0 gap-0.5 pt-1">
            <button type="button" disabled={i === 0} onClick={() => onChange(move(items, i, i - 1))} className="rounded-md p-1 text-slate-400 hover:bg-slate-100 disabled:opacity-30" aria-label="Move up"><ArrowUp className="h-4 w-4" /></button>
            <button type="button" onClick={() => onChange(items.filter((_, j) => j !== i))} className="rounded-md p-1 text-slate-400 hover:bg-red-50 hover:text-red-600" aria-label="Remove"><X className="h-4 w-4" /></button>
          </div>
        </div>
      ))}
      <button type="button" onClick={() => onChange([...items, ""])} className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
        <Plus className="h-4 w-4" /> {addLabel}
      </button>
    </div>
  );
}

function useUploader(token: string) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const upload = async (files: File[]) => {
    setBusy(true);
    setError(null);
    const urls: { url: string; alt: string }[] = [];
    try {
      for (const f of files) {
        const m = await uploadImage(f, token);
        urls.push({ url: m.url, alt: m.alt });
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setBusy(false);
    }
    return urls;
  };
  return { busy, error, upload };
}

function ImageField({ token, value, onChange, compact = false }: { token: string; value: string; onChange: (v: string) => void; compact?: boolean }) {
  const input = useRef<HTMLInputElement>(null);
  const [library, setLibrary] = useState(false);
  const { busy, error, upload } = useUploader(token);
  const src = resolveImage(value);

  return (
    <div className={compact ? "space-y-1.5" : "flex flex-wrap items-start gap-4"}>
      <div className={`overflow-hidden rounded-lg bg-slate-100 ${compact ? "aspect-[3/2] w-full" : "aspect-[3/2] w-48"} flex items-center justify-center`}>
        {busy ? <Loader2 className="h-5 w-5 animate-spin text-slate-400" /> : src ? <img src={src} alt="" className="h-full w-full object-cover" /> : <ImagePlus className="h-6 w-6 text-slate-300" />}
      </div>
      <div className={compact ? "flex gap-1.5" : "flex flex-col gap-2"}>
        <button type="button" disabled={busy} onClick={() => input.current?.click()} className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-white hover:bg-primary/90 disabled:opacity-60">
          <Upload className="h-3.5 w-3.5" /> {compact ? "Upload" : "Upload from device"}
        </button>
        <button type="button" onClick={() => setLibrary(true)} className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold hover:bg-slate-50">
          <ImagePlus className="h-3.5 w-3.5" /> {compact ? "Library" : "Media library"}
        </button>
        {error && <p className="text-xs text-red-600">{error}</p>}
      </div>
      <input ref={input} type="file" accept={ACCEPT_ATTR} hidden onChange={async (e) => {
        const f = e.target.files?.[0];
        e.target.value = "";
        if (!f) return;
        const [m] = await upload([f]);
        if (m) onChange(m.url);
      }} />
      <MediaLibraryModal token={token} open={library} onClose={() => setLibrary(false)} title="Choose image" selectLabel="Use image" onSelect={(m) => onChange(m.url)} />
    </div>
  );
}

function GalleryFields({ token, items, onChange }: { token: string; items: CampaignContent["gallery"]; onChange: (v: CampaignContent["gallery"]) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [library, setLibrary] = useState(false);
  const { busy, error, upload } = useUploader(token);
  const itemsRef = useRef(items);
  itemsRef.current = items;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <button type="button" disabled={busy} onClick={() => input.current?.click()} className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-white hover:bg-primary/90 disabled:opacity-60">
          {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />} Upload photos
        </button>
        <button type="button" onClick={() => setLibrary(true)} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold hover:bg-slate-50">
          <ImagePlus className="h-3.5 w-3.5" /> From library
        </button>
        {error && <span className="text-xs text-red-600">{error}</span>}
        <input ref={input} type="file" accept={ACCEPT_ATTR} multiple hidden onChange={async (e) => {
          const files = Array.from(e.target.files ?? []);
          e.target.value = "";
          if (!files.length) return;
          const added = await upload(files);
          onChange([...itemsRef.current, ...added.map((m) => ({ src: m.url, alt: m.alt, tall: false }))]);
        }} />
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {items.map((g, i) => (
          <div key={`${g.src}-${i}`} className="rounded-xl border border-slate-200 bg-white p-2">
            <div className="relative">
              <img src={resolveImage(g.src)} alt="" className="aspect-square w-full rounded-lg bg-slate-100 object-cover" />
              {i === 0 && <span className="absolute left-1.5 top-1.5 rounded bg-black/60 px-1.5 py-0.5 text-[10px] font-semibold text-white">Large</span>}
              <div className="absolute right-1.5 top-1.5 flex gap-1">
                <button type="button" disabled={i === 0} onClick={() => onChange(move(items, i, i - 1))} className="rounded-full bg-white/90 p-1 shadow disabled:opacity-40" aria-label="Move earlier"><ArrowUp className="h-3.5 w-3.5 -rotate-90" /></button>
                <button type="button" disabled={i === items.length - 1} onClick={() => onChange(move(items, i, i + 1))} className="rounded-full bg-white/90 p-1 shadow disabled:opacity-40" aria-label="Move later"><ArrowDown className="h-3.5 w-3.5 -rotate-90" /></button>
                <button type="button" onClick={() => onChange(items.filter((_, j) => j !== i))} className="rounded-full bg-white/90 p-1 text-red-600 shadow" aria-label="Remove photo"><X className="h-3.5 w-3.5" /></button>
              </div>
            </div>
            <input value={g.alt} onChange={(e) => onChange(items.map((x, j) => (j === i ? { ...x, alt: e.target.value } : x)))} placeholder="Caption / alt text" className="mt-2 w-full rounded-md border border-slate-200 px-2 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-primary" />
            <label className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-500">
              <input type="checkbox" checked={g.tall} onChange={(e) => onChange(items.map((x, j) => (j === i ? { ...x, tall: e.target.checked } : x)))} /> Tall
            </label>
          </div>
        ))}
      </div>
      <MediaLibraryModal token={token} open={library} onClose={() => setLibrary(false)} title="Add photos" selectLabel="Add to gallery" onSelect={(m) => onChange([...itemsRef.current, { src: m.url, alt: m.alt, tall: false }])} />
    </div>
  );
}

function MediaFields({ item, onChange, token }: { item: CampaignMedia; onChange: (v: CampaignMedia) => void; token: string }) {
  const kindLabel = item.kind === "youtube" ? "YouTube" : item.kind === "video" ? "Video file" : "Audio";
  return (
    <div className="space-y-2">
      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">{kindLabel}</div>
      <div className="grid gap-2 sm:grid-cols-[12rem_1fr]">
        <input value={item.outlet} onChange={(e) => onChange({ ...item, outlet: e.target.value })} placeholder="Outlet (e.g. TVC News)" className={fieldClass} />
        <input value={item.title} onChange={(e) => onChange({ ...item, title: e.target.value })} placeholder="Report title" className={fieldClass} />
      </div>
      {item.kind === "youtube" && (
        <input
          value={item.youtubeId}
          onChange={(e) => onChange({ ...item, youtubeId: youtubeIdFrom(e.target.value) })}
          placeholder="Paste the YouTube link"
          className={fieldClass}
        />
      )}
      {item.kind === "video" && (
        <div className="grid gap-2 sm:grid-cols-[10rem_1fr] items-start">
          <ImageField token={token} value={item.poster} onChange={(v) => onChange({ ...item, poster: v })} compact />
          <div>
            <label className={labelClass}>Video file</label>
            <input value={item.src} onChange={(e) => onChange({ ...item, src: e.target.value })} className={fieldClass} />
            <p className="mt-1 text-xs text-slate-400">The thumbnail on the left is shown before the video plays.</p>
          </div>
        </div>
      )}
      {item.kind === "audio" && (
        <div className="grid gap-2 sm:grid-cols-2">
          <input value={item.src} onChange={(e) => onChange({ ...item, src: e.target.value })} placeholder="Audio file" className={fieldClass} />
          <input value={item.link} onChange={(e) => onChange({ ...item, link: e.target.value })} placeholder="Article link (https://…)" className={fieldClass} />
        </div>
      )}
    </div>
  );
}
