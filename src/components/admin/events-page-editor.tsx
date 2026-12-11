import { useEffect, useState } from "react";
import { ArrowLeft, ExternalLink, Loader2, RotateCcw } from "lucide-react";

import { adminGetEventsPage, adminResetEventsPage, adminSaveEventsPage } from "@/lib/api/events-page.functions";
import type { EventsPageContent } from "@/lib/events-page-content";
import { Field, GalleryFields, ImageField, Section, fieldClass } from "./form-blocks";

/** Editor for the Events page's own content (not individual events). */
export function EventsPageEditor({ token, onClose }: { token: string; onClose: () => void }) {
  const [c, setC] = useState<EventsPageContent | null>(null);
  const [customised, setCustomised] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ kind: "ok" | "error"; text: string } | null>(null);

  useEffect(() => {
    adminGetEventsPage({ data: { token } }).then((res) => {
      if (res.ok) {
        setC(res.data.content);
        setCustomised(res.data.customised);
      } else setNotice({ kind: "error", text: res.error === "unauthorized" ? "Your session has expired. Please sign in again." : res.error });
    });
  }, [token]);

  useEffect(() => {
    if (!dirty) return;
    const h = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  const set = <K extends keyof EventsPageContent>(key: K, value: EventsPageContent[K]) => {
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
    const res = await adminSaveEventsPage({ data: { token, content: c } });
    setSaving(false);
    if (!res.ok) return setNotice({ kind: "error", text: res.error.startsWith("[") ? "Some fields are invalid. Check the images and links." : res.error });
    setC(res.data.content);
    setCustomised(true);
    setDirty(false);
    setNotice({ kind: "ok", text: "Changes saved — the Events page is updated." });
  };

  const reset = async () => {
    if (!confirm("Discard all edits and restore the original Events page content?")) return;
    const res = await adminResetEventsPage({ data: { token } });
    if (!res.ok) return setNotice({ kind: "error", text: res.error });
    setC(res.data.content);
    setCustomised(false);
    setDirty(false);
    setNotice({ kind: "ok", text: "Original content restored." });
  };

  return (
    <div className="fixed inset-0 z-[60] flex flex-col bg-slate-100">
      <header className="flex h-16 shrink-0 items-center gap-3 border-b border-slate-200 bg-white px-4">
        <button type="button" onClick={close} className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">
          <ArrowLeft className="h-4 w-4" /> Events
        </button>
        <span className="hidden sm:inline text-sm font-semibold text-slate-800">Events page settings</span>
        {dirty && <span className="text-xs text-slate-400">Unsaved changes</span>}
        <div className="ml-auto flex items-center gap-2">
          {notice && <span className={`hidden lg:inline text-sm ${notice.kind === "ok" ? "text-green-700" : "text-red-600"}`}>{notice.text}</span>}
          {customised && (
            <button type="button" onClick={reset} className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-500 hover:bg-slate-100">
              <RotateCcw className="h-4 w-4" /> <span className="hidden md:inline">Restore original</span>
            </button>
          )}
          <a href="/events" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold hover:bg-slate-50">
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
        <main className="min-h-0 flex-1 overflow-y-auto">
          <div className="mx-auto max-w-3xl space-y-8 px-6 py-8 pb-32">
            <Section id="ep-hero" title="Default banner" hint="Shown at the top of the Events page when there is no upcoming event. When an event is upcoming, its own title, date and flyer are shown instead.">
              <Field label="Small label"><input value={c.hero.kicker} onChange={(e) => set("hero", { ...c.hero, kicker: e.target.value })} className={fieldClass} /></Field>
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Heading"><input value={c.hero.title} onChange={(e) => set("hero", { ...c.hero, title: e.target.value })} className={fieldClass} /></Field>
                <Field label="Heading (gold, italic part)"><input value={c.hero.highlight} onChange={(e) => set("hero", { ...c.hero, highlight: e.target.value })} className={fieldClass} /></Field>
              </div>
              <Field label="Introduction"><textarea rows={3} value={c.hero.intro} onChange={(e) => set("hero", { ...c.hero, intro: e.target.value })} className={fieldClass} /></Field>
              <Field label="Background photo"><ImageField token={token} value={c.hero.image} onChange={(v) => set("hero", { ...c.hero, image: v })} /></Field>
            </Section>

            <Section id="ep-flyer" title="Default flyer" hint="The large flyer under the banner when no upcoming event is featured.">
              <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <input type="checkbox" checked={c.flyer.show} onChange={(e) => set("flyer", { ...c.flyer, show: e.target.checked })} className="h-4 w-4" /> Show the flyer section
              </label>
              <Field label="Label above the flyer"><input value={c.flyer.label} onChange={(e) => set("flyer", { ...c.flyer, label: e.target.value })} className={fieldClass} /></Field>
              <Field label="Flyer image">
                <ImageField token={token} value={c.flyer.image} onChange={(v) => set("flyer", { ...c.flyer, image: v })} />
                <input value={c.flyer.alt} onChange={(e) => set("flyer", { ...c.flyer, alt: e.target.value })} placeholder="Describe the flyer" className={`${fieldClass} mt-2`} />
              </Field>
            </Section>

            <Section id="ep-past" title="Past events heading">
              <Field label="Heading"><input value={c.past.title} onChange={(e) => set("past", { ...c.past, title: e.target.value })} className={fieldClass} /></Field>
              <Field label="Introduction"><textarea rows={3} value={c.past.intro} onChange={(e) => set("past", { ...c.past, intro: e.target.value })} className={fieldClass} /></Field>
            </Section>

            <Section id="ep-carousel" title="Photo carousel" hint="The scrolling “Moments of impact” photos at the bottom of the Events page and on the homepage.">
              <div className="grid gap-3 sm:grid-cols-3">
                <Field label="Small label"><input value={c.carousel.kicker} onChange={(e) => set("carousel", { ...c.carousel, kicker: e.target.value })} className={fieldClass} /></Field>
                <Field label="Heading"><input value={c.carousel.title} onChange={(e) => set("carousel", { ...c.carousel, title: e.target.value })} className={fieldClass} /></Field>
                <Field label="Heading (italic part)"><input value={c.carousel.highlight} onChange={(e) => set("carousel", { ...c.carousel, highlight: e.target.value })} className={fieldClass} /></Field>
              </div>
              <Field label="Button text"><input value={c.carousel.buttonLabel} onChange={(e) => set("carousel", { ...c.carousel, buttonLabel: e.target.value })} className={fieldClass} /></Field>
              <GalleryFields token={token} items={c.carousel.images} onChange={(v) => set("carousel", { ...c.carousel, images: v })} showTall={false} firstLarge={false} />
            </Section>
          </div>
        </main>
      )}
    </div>
  );
}
