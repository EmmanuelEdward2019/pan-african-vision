import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Copy, ImagePlus, Loader2, Trash2, Upload, X } from "lucide-react";

import { adminDeleteMedia, adminListMedia, adminUpdateMediaAlt } from "@/lib/api/cms.functions";
import { ACCEPT_ATTR, uploadImage, type UploadedMedia } from "@/lib/image-upload";

export type MediaItem = UploadedMedia;

function formatSize(bytes: number) {
  return bytes > 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.round(bytes / 1024)} KB`;
}

/** Upload drop zone + grid of uploaded images. In "pick" mode, choosing an image calls onSelect. */
export function MediaGrid({
  token,
  onSelect,
  selectLabel = "Use this image",
}: {
  token: string;
  onSelect?: (item: MediaItem) => void;
  selectLabel?: string;
}) {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<MediaItem | null>(null);
  const [altDraft, setAltDraft] = useState("");
  const [copied, setCopied] = useState(false);
  const [dragging, setDragging] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await adminListMedia({ data: { token } });
    if (res.ok) setItems(res.data);
    else setError(res.error === "unauthorized" ? "Sign in with the server admin token to manage media." : res.error);
    setLoading(false);
  }, [token]);

  useEffect(() => { load(); }, [load]);

  const select = (item: MediaItem | null) => {
    setSelected(item);
    setAltDraft(item?.alt ?? "");
    setCopied(false);
  };

  const uploadFiles = async (files: FileList | File[]) => {
    setError(null);
    const list = Array.from(files);
    setUploading((n) => n + list.length);
    for (const file of list) {
      try {
        const item = await uploadImage(file, token);
        setItems((prev) => [item, ...prev]);
        select(item);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Upload failed");
      } finally {
        setUploading((n) => n - 1);
      }
    }
  };

  const saveAlt = async () => {
    if (!selected) return;
    const res = await adminUpdateMediaAlt({ data: { token, id: selected.id, alt: altDraft } });
    if (res.ok) {
      const updated = { ...selected, alt: altDraft.trim() };
      setItems((prev) => prev.map((m) => (m.id === selected.id ? updated : m)));
      setSelected(updated);
    } else setError(res.error);
  };

  const remove = async () => {
    if (!selected || !confirm("Delete this image permanently? Posts using it will show a broken image.")) return;
    const res = await adminDeleteMedia({ data: { token, id: selected.id } });
    if (res.ok) {
      setItems((prev) => prev.filter((m) => m.id !== selected.id));
      select(null);
    } else setError(res.error);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 min-h-0 flex-1">
      <div className="flex-1 min-w-0 flex flex-col">
        <div
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            if (e.dataTransfer.files.length) uploadFiles(e.dataTransfer.files);
          }}
          className={`rounded-2xl border-2 border-dashed p-6 text-center transition-colors ${dragging ? "border-gold bg-gold/5" : "border-slate-200 bg-slate-50"}`}
        >
          <Upload className="h-7 w-7 mx-auto text-slate-400" />
          <p className="mt-2 text-sm text-slate-600">Drag images here, or</p>
          <button
            type="button"
            onClick={() => fileInput.current?.click()}
            className="mt-3 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary/90"
          >
            <ImagePlus className="h-4 w-4" /> Upload from device
          </button>
          <input
            ref={fileInput}
            type="file"
            accept={ACCEPT_ATTR}
            multiple
            hidden
            onChange={(e) => {
              if (e.target.files?.length) uploadFiles(e.target.files);
              e.target.value = "";
            }}
          />
          <p className="mt-2 text-xs text-slate-400">JPEG, PNG, WebP, GIF or AVIF. Large photos are resized automatically.</p>
          {uploading > 0 && (
            <p className="mt-3 inline-flex items-center gap-2 text-sm text-primary">
              <Loader2 className="h-4 w-4 animate-spin" /> Uploading {uploading} image{uploading > 1 ? "s" : ""}…
            </p>
          )}
        </div>

        {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

        <div className="mt-4 overflow-y-auto min-h-0 flex-1">
          {loading ? (
            <p className="py-10 text-center text-sm text-slate-400">Loading media…</p>
          ) : items.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-400">No images uploaded yet.</p>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-4 xl:grid-cols-6 gap-3">
              {items.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => select(m)}
                  onDoubleClick={() => onSelect?.(m)}
                  className={`relative aspect-square overflow-hidden rounded-xl border-2 bg-slate-100 ${selected?.id === m.id ? "border-gold ring-2 ring-gold/40" : "border-transparent hover:border-slate-300"}`}
                >
                  <img src={m.url} alt={m.alt} loading="lazy" className="h-full w-full object-cover" />
                  {selected?.id === m.id && (
                    <span className="absolute top-1.5 right-1.5 rounded-full bg-gold p-1 text-white"><Check className="h-3 w-3" /></span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {selected && (
        <aside className="lg:w-72 shrink-0 rounded-2xl border border-slate-200 bg-white p-4 space-y-4 self-start">
          <img src={selected.url} alt={selected.alt} className="w-full rounded-lg bg-slate-100 object-contain max-h-48" />
          <div className="text-xs text-slate-500 space-y-0.5">
            <p className="font-medium text-slate-700 break-all">{selected.filename}</p>
            <p>{selected.width && selected.height ? `${selected.width} × ${selected.height} · ` : ""}{formatSize(selected.size)}</p>
            <p>Uploaded {new Date(selected.createdAt).toLocaleDateString()}</p>
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Alt text</label>
            <textarea
              value={altDraft}
              onChange={(e) => setAltDraft(e.target.value)}
              onBlur={saveAlt}
              rows={2}
              placeholder="Describe the image for screen readers and Google"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => { navigator.clipboard.writeText(selected.url); setCopied(true); }}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold hover:bg-slate-50"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} {copied ? "Copied" : "Copy URL"}
            </button>
            <button type="button" onClick={remove} className="inline-flex items-center justify-center rounded-lg border border-red-200 px-3 py-2 text-red-600 hover:bg-red-50" title="Delete image">
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
          {onSelect && (
            <button
              type="button"
              onClick={async () => {
                if (altDraft !== selected.alt) await saveAlt();
                onSelect({ ...selected, alt: altDraft.trim() });
              }}
              className="w-full rounded-xl bg-gold px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-pa"
            >
              {selectLabel}
            </button>
          )}
        </aside>
      )}
    </div>
  );
}

/** Full-screen-ish modal wrapper around MediaGrid for picking an image. */
export function MediaLibraryModal({
  token,
  open,
  onClose,
  onSelect,
  title = "Media library",
  selectLabel,
}: {
  token: string;
  open: boolean;
  onClose: () => void;
  onSelect: (item: MediaItem) => void;
  title?: string;
  selectLabel?: string;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-900/60 p-4" onMouseDown={onClose}>
      <div
        className="flex h-[85vh] w-full max-w-6xl flex-col rounded-2xl bg-white p-6 shadow-2xl"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold">{title}</h2>
          <button type="button" onClick={onClose} className="rounded-lg p-2 hover:bg-slate-100" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>
        <MediaGrid token={token} onSelect={(m) => { onSelect(m); onClose(); }} selectLabel={selectLabel} />
      </div>
    </div>
  );
}
