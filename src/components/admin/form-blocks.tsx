import { useRef, useState, type ReactNode } from "react";
import { ArrowDown, ArrowUp, FileUp, ImagePlus, Loader2, Plus, Trash2, Upload, X } from "lucide-react";

import { FILE_ACCEPT, uploadFile } from "@/lib/file-upload";
import { ACCEPT_ATTR, uploadImage } from "@/lib/image-upload";
import { resolveImage } from "@/lib/site-assets";
import { MediaLibraryModal } from "./media-library";

// Form building blocks shared by the admin page editors.

export const fieldClass = "w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary";
export const labelClass = "block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1";


export function Section({ id, title, hint, children }: { id: string; title: string; hint?: string; children: ReactNode }) {
  return (
    <section id={`cs-${id}`} className="scroll-mt-6 rounded-2xl border border-slate-200 bg-white p-6">
      <h2 className="text-lg font-bold text-slate-900">{title}</h2>
      {hint && <p className="mt-1 text-sm text-slate-500">{hint}</p>}
      <div className="mt-5 space-y-4">{children}</div>
    </section>
  );
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <label className={labelClass}>{label}</label>
      {children}
    </div>
  );
}

export function HeadingFields({ value, onChange }: { value: { kicker: string; title: string }; onChange: (v: { kicker: string; title: string }) => void }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Field label="Small label"><input value={value.kicker} onChange={(e) => onChange({ ...value, kicker: e.target.value })} className={fieldClass} /></Field>
      <Field label="Section heading"><input value={value.title} onChange={(e) => onChange({ ...value, title: e.target.value })} className={fieldClass} /></Field>
    </div>
  );
}

export function RowControls({ index, count, onMove, onRemove }: { index: number; count: number; onMove: (to: number) => void; onRemove: () => void }) {
  const btn = "rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-30 disabled:hover:bg-transparent";
  return (
    <div className="flex shrink-0 flex-col gap-0.5">
      <button type="button" className={btn} disabled={index === 0} onClick={() => onMove(index - 1)} aria-label="Move up"><ArrowUp className="h-4 w-4" /></button>
      <button type="button" className={btn} disabled={index === count - 1} onClick={() => onMove(index + 1)} aria-label="Move down"><ArrowDown className="h-4 w-4" /></button>
      <button type="button" className={`${btn} hover:!text-red-600`} onClick={onRemove} aria-label="Remove"><Trash2 className="h-4 w-4" /></button>
    </div>
  );
}

export function move<T>(arr: T[], from: number, to: number) {
  const next = [...arr];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

export function ItemList<T>({ items, onChange, render, blank, addLabel }: {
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

export function StringList({ items, onChange, addLabel, multiline = false }: { items: string[]; onChange: (v: string[]) => void; addLabel: string; multiline?: boolean }) {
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

export function useUploader(token: string) {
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

export function ImageField({ token, value, onChange, compact = false }: { token: string; value: string; onChange: (v: string) => void; compact?: boolean }) {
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

type GalleryItem = { src: string; alt: string; tall?: boolean };

export function GalleryFields<T extends GalleryItem>({ token, items, onChange, showTall = true, firstLarge = true }: {
  token: string; items: T[]; onChange: (v: T[]) => void; showTall?: boolean; firstLarge?: boolean;
}) {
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
          onChange([...itemsRef.current, ...added.map((m) => ({ src: m.url, alt: m.alt, ...(showTall ? { tall: false } : {}) }) as T)]);
        }} />
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {items.map((g, i) => (
          <div key={`${g.src}-${i}`} className="rounded-xl border border-slate-200 bg-white p-2">
            <div className="relative">
              <img src={resolveImage(g.src)} alt="" className="aspect-square w-full rounded-lg bg-slate-100 object-cover" />
              {firstLarge && i === 0 && <span className="absolute left-1.5 top-1.5 rounded bg-black/60 px-1.5 py-0.5 text-[10px] font-semibold text-white">Large</span>}
              <div className="absolute right-1.5 top-1.5 flex gap-1">
                <button type="button" disabled={i === 0} onClick={() => onChange(move(items, i, i - 1))} className="rounded-full bg-white/90 p-1 shadow disabled:opacity-40" aria-label="Move earlier"><ArrowUp className="h-3.5 w-3.5 -rotate-90" /></button>
                <button type="button" disabled={i === items.length - 1} onClick={() => onChange(move(items, i, i + 1))} className="rounded-full bg-white/90 p-1 shadow disabled:opacity-40" aria-label="Move later"><ArrowDown className="h-3.5 w-3.5 -rotate-90" /></button>
                <button type="button" onClick={() => onChange(items.filter((_, j) => j !== i))} className="rounded-full bg-white/90 p-1 text-red-600 shadow" aria-label="Remove photo"><X className="h-3.5 w-3.5" /></button>
              </div>
            </div>
            <input value={g.alt} onChange={(e) => onChange(items.map((x, j) => (j === i ? { ...x, alt: e.target.value } : x)))} placeholder="Caption / alt text" className="mt-2 w-full rounded-md border border-slate-200 px-2 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-primary" />
            {showTall && (
              <label className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-500">
                <input type="checkbox" checked={!!g.tall} onChange={(e) => onChange(items.map((x, j) => (j === i ? { ...x, tall: e.target.checked } : x)))} /> Tall
              </label>
            )}
          </div>
        ))}
      </div>
      <MediaLibraryModal token={token} open={library} onClose={() => setLibrary(false)} title="Add photos" selectLabel="Add to gallery" onSelect={(m) => onChange([...itemsRef.current, { src: m.url, alt: m.alt, ...(showTall ? { tall: false } : {}) } as T])} />
    </div>
  );
}


/** A link to a large file (PDF, video, audio): upload from the device or paste a link. */
export function FileField({ token, value, onChange, kind, placeholder }: {
  token: string; value: string; onChange: (v: string) => void; kind: keyof typeof FILE_ACCEPT; placeholder?: string;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const label = kind === "pdf" ? "PDF" : kind === "video" ? "video" : "audio file";

  return (
    <div className="space-y-1.5">
      <div className="flex gap-2">
        <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder ?? "https://…"} className={fieldClass} />
        <button
          type="button"
          disabled={progress !== null}
          onClick={() => input.current?.click()}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-white hover:bg-primary/90 disabled:opacity-60"
        >
          {progress !== null ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <FileUp className="h-3.5 w-3.5" />}
          {progress !== null ? `${progress}%` : `Upload ${label}`}
        </button>
      </div>
      {error && <p className="text-xs text-red-600">{error}</p>}
      <input ref={input} type="file" accept={FILE_ACCEPT[kind]} hidden onChange={async (e) => {
        const f = e.target.files?.[0];
        e.target.value = "";
        if (!f) return;
        setError(null);
        setProgress(0);
        try {
          onChange(await uploadFile(f, token, setProgress));
        } catch (err) {
          setError(err instanceof Error ? err.message : "Upload failed");
        } finally {
          setProgress(null);
        }
      }} />
    </div>
  );
}
