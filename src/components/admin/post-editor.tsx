import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { EditorContent, useEditor, useEditorState, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import TextAlign from "@tiptap/extension-text-align";
import Placeholder from "@tiptap/extension-placeholder";
import Youtube from "@tiptap/extension-youtube";
import {
  AlignCenter, AlignLeft, AlignRight, ArrowLeft, Bold, ChevronDown, Code, Eye, Heading2, Heading3, Heading4,
  ImageIcon, ImagePlus, Italic, Link2, Link2Off, List, ListOrdered, Loader2, Minus, Pilcrow, Quote, Redo2,
  RemoveFormatting, Strikethrough, Underline as UnderlineIcon, Undo2, Upload, X, Youtube as YoutubeIcon,
} from "lucide-react";

import { adminGetPost, adminSavePost } from "@/lib/api/cms.functions";
import { ACCEPT_ATTR, uploadImage } from "@/lib/image-upload";
import {
  analyzeSeo, countWords, effectiveMetaDescription, effectiveSeoTitle, htmlToText, META_MAX, META_MIN,
  readingMinutes, SEO_TITLE_MAX,
} from "@/lib/seo-analysis";
import { slugify } from "@/lib/slug";
import { MediaLibraryModal, type MediaItem } from "./media-library";

const SITE = "https://www.panafricanwomenprojects.org";
const DEFAULT_CATEGORIES = ["News", "Press Release", "Blog", "Opinion", "Democracy", "Education", "Health", "Empowerment", "Advocacy", "Events"];

type EditorState = {
  id?: string;
  title: string;
  slug: string;
  slugTouched: boolean;
  contentHtml: string;
  excerpt: string;
  featuredImage: string;
  featuredImageAlt: string;
  category: string;
  tags: string[];
  status: "draft" | "published";
  seoTitle: string;
  metaDescription: string;
  focusKeyword: string;
  author: string;
  publishedAt: string | null;
};

const EMPTY: EditorState = {
  title: "", slug: "", slugTouched: false, contentHtml: "", excerpt: "", featuredImage: "", featuredImageAlt: "",
  category: "", tags: [], status: "draft", seoTitle: "", metaDescription: "", focusKeyword: "",
  author: "Pan African Women Projects", publishedAt: null,
};

/** "2026-12-11T14:30" (local) <-> ISO */
function toLocalInput(iso: string | null) {
  if (!iso) return "";
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function PostEditor({
  token,
  postId,
  categories,
  onClose,
  onSaved,
}: {
  token: string;
  postId: string | null;
  categories: string[];
  onClose: () => void;
  onSaved: () => void;
}) {
  const [state, setState] = useState<EditorState>(EMPTY);
  const [loading, setLoading] = useState(!!postId);
  const [saving, setSaving] = useState<null | "draft" | "publish" | "update">(null);
  const [dirty, setDirty] = useState(false);
  const [notice, setNotice] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [sideTab, setSideTab] = useState<"post" | "seo">("post");
  const [mediaFor, setMediaFor] = useState<null | "featured" | "content">(null);
  const [dialog, setDialog] = useState<null | "link" | "youtube" | "image-url">(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [uploadingInline, setUploadingInline] = useState(0);
  const tokenRef = useRef(token);
  tokenRef.current = token;

  const update = useCallback((patch: Partial<EditorState>) => {
    setState((s) => ({ ...s, ...patch }));
    setDirty(true);
  }, []);

  // Upload files dropped/pasted into the editor and insert them where the cursor is.
  const insertFiles = useCallback(async (editor: Editor, files: File[], pos?: number) => {
    for (const file of files) {
      setUploadingInline((n) => n + 1);
      try {
        const item = await uploadImage(file, tokenRef.current);
        const chain = editor.chain().focus();
        (pos !== undefined ? chain.insertContentAt(pos, { type: "image", attrs: { src: item.url, alt: item.alt } }) : chain.setImage({ src: item.url, alt: item.alt })).run();
      } catch (e) {
        setNotice({ kind: "error", text: e instanceof Error ? e.message : "Upload failed" });
      } finally {
        setUploadingInline((n) => n - 1);
      }
    }
  }, []);

  const editorRef = useRef<Editor | null>(null);
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3, 4] },
        link: { openOnClick: false, autolink: true, defaultProtocol: "https" },
      }),
      Image.configure({ inline: false }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Placeholder.configure({ placeholder: "Start writing your story… (drag in or paste images to upload them)" }),
      Youtube.configure({ nocookie: true, allowFullscreen: true, width: 640, height: 360 }),
    ],
    content: "",
    editorProps: {
      attributes: { class: "post-content" },
      handlePaste: (_view, event) => {
        const files = Array.from(event.clipboardData?.files ?? []).filter((f) => f.type.startsWith("image/"));
        if (!files.length || !editorRef.current) return false;
        insertFiles(editorRef.current, files);
        return true;
      },
      handleDrop: (view, event) => {
        const files = Array.from(event.dataTransfer?.files ?? []).filter((f) => f.type.startsWith("image/"));
        if (!files.length || !editorRef.current) return false;
        const pos = view.posAtCoords({ left: event.clientX, top: event.clientY })?.pos;
        insertFiles(editorRef.current, files, pos);
        return true;
      },
    },
    onUpdate: ({ editor: e }) => {
      setState((s) => ({ ...s, contentHtml: e.getHTML() }));
      setDirty(true);
    },
  });
  editorRef.current = editor;

  // Load an existing post.
  useEffect(() => {
    if (!postId || !editor) return;
    let cancelled = false;
    (async () => {
      const res = await adminGetPost({ data: { token, id: postId } });
      if (cancelled) return;
      if (!res.ok) {
        setNotice({ kind: "error", text: res.error === "unauthorized" ? "Sign in with the server admin token to edit posts." : res.error });
      } else {
        const p = res.data;
        setState({ ...p, slugTouched: true, id: p.id });
        editor.commands.setContent(p.contentHtml, { emitUpdate: false });
      }
      setLoading(false);
    })();
    return () => { cancelled = true; };
  }, [postId, editor, token]);

  // Auto-generate the slug from the title until the slug is edited by hand.
  const setTitle = (title: string) => update({ title, ...(state.slugTouched ? {} : { slug: slugify(title) }) });

  const save = useCallback(async (mode: "draft" | "publish" | "update") => {
    if (!state.title.trim()) {
      setNotice({ kind: "error", text: "Add a title before saving." });
      return;
    }
    setSaving(mode);
    setNotice(null);
    const status = mode === "draft" ? "draft" : "published";
    const res = await adminSavePost({
      data: {
        token,
        post: {
          id: state.id,
          title: state.title,
          slug: state.slug,
          contentHtml: editor?.getHTML() ?? state.contentHtml,
          excerpt: state.excerpt,
          featuredImage: state.featuredImage,
          featuredImageAlt: state.featuredImageAlt,
          category: state.category,
          tags: state.tags,
          status,
          seoTitle: state.seoTitle,
          metaDescription: state.metaDescription,
          focusKeyword: state.focusKeyword,
          author: state.author,
          publishedAt: state.publishedAt,
        },
      },
    });
    setSaving(null);
    if (!res.ok) {
      setNotice({ kind: "error", text: res.error === "unauthorized" ? "Your session can't save posts. Sign in with the server admin token." : res.error });
      return;
    }
    const p = res.data;
    setState((s) => ({ ...s, id: p.id, slug: p.slug, slugTouched: true, status: p.status, publishedAt: p.publishedAt }));
    setDirty(false);
    setNotice({
      kind: "ok",
      text: mode === "draft" ? "Draft saved." : mode === "publish" ? "Post published!" : "Post updated.",
    });
    onSaved();
  }, [state, editor, token, onSaved]);

  // Ctrl/Cmd + S saves.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        save(state.status === "published" ? "update" : "draft");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [save, state.status]);

  // Warn before leaving with unsaved changes.
  useEffect(() => {
    if (!dirty) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => { e.preventDefault(); };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [dirty]);

  const close = () => {
    if (dirty && !confirm("You have unsaved changes. Leave without saving?")) return;
    onClose();
  };

  const seo = useMemo(() => analyzeSeo(state), [state]);
  const words = countWords(htmlToText(state.contentHtml));
  const allCategories = useMemo(
    () => [...new Set([...DEFAULT_CATEGORIES, ...categories].filter(Boolean))].sort(),
    [categories],
  );
  const scheduled = state.status === "published" && state.publishedAt && new Date(state.publishedAt) > new Date();

  if (!editor) return null;

  return (
    <div className="fixed inset-0 z-[60] flex flex-col bg-slate-100">
      {/* Top bar */}
      <header className="flex h-16 shrink-0 items-center gap-3 border-b border-slate-200 bg-white px-4">
        <button type="button" onClick={close} className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">
          <ArrowLeft className="h-4 w-4" /> Posts
        </button>
        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${state.status === "published" ? (scheduled ? "bg-blue-50 text-blue-700" : "bg-green-50 text-green-700") : "bg-slate-100 text-slate-600"}`}>
          {state.status === "published" ? (scheduled ? "Scheduled" : "Published") : "Draft"}
        </span>
        {dirty && <span className="text-xs text-slate-400">Unsaved changes</span>}
        {uploadingInline > 0 && (
          <span className="inline-flex items-center gap-1.5 text-xs text-primary"><Loader2 className="h-3.5 w-3.5 animate-spin" /> Uploading image…</span>
        )}
        <div className="ml-auto flex items-center gap-2">
          {notice && (
            <span className={`hidden md:inline text-sm ${notice.kind === "ok" ? "text-green-700" : "text-red-600"}`}>{notice.text}</span>
          )}
          {state.status === "draft" ? (
            <button type="button" disabled={!!saving} onClick={() => save("draft")} className="rounded-lg px-4 py-2 text-sm font-semibold text-primary hover:bg-primary/5 disabled:opacity-50">
              {saving === "draft" ? "Saving…" : "Save draft"}
            </button>
          ) : (
            <button type="button" disabled={!!saving} onClick={() => save("draft")} className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 disabled:opacity-50">
              Switch to draft
            </button>
          )}
          <button type="button" onClick={() => setPreviewOpen(true)} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold hover:bg-slate-50">
            <Eye className="h-4 w-4" /> Preview
          </button>
          {state.status === "published" && !scheduled && state.id && !dirty && (
            <a href={`/news/${state.slug}`} target="_blank" rel="noreferrer" className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold hover:bg-slate-50">View post</a>
          )}
          <button
            type="button"
            disabled={!!saving}
            onClick={() => save(state.status === "published" ? "update" : "publish")}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-white hover:bg-primary/90 disabled:opacity-60"
          >
            {(saving === "publish" || saving === "update") && <Loader2 className="h-4 w-4 animate-spin" />}
            {state.status === "published" ? "Update" : state.publishedAt && new Date(state.publishedAt) > new Date() ? "Schedule" : "Publish"}
          </button>
        </div>
      </header>
      {notice && <div className={`md:hidden px-4 py-2 text-sm ${notice.kind === "ok" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>{notice.text}</div>}

      <div className="flex min-h-0 flex-1">
        {/* Writing area */}
        <main className="min-w-0 flex-1 overflow-y-auto">
          {loading ? (
            <div className="flex h-full items-center justify-center text-slate-400"><Loader2 className="h-6 w-6 animate-spin" /></div>
          ) : (
            <div className="mx-auto max-w-3xl px-6 py-10">
              <textarea
                value={state.title}
                onChange={(e) => setTitle(e.target.value.replace(/\n/g, " "))}
                placeholder="Add title"
                rows={1}
                className="w-full resize-none bg-transparent font-display text-4xl md:text-5xl leading-tight text-slate-900 placeholder:text-slate-300 focus:outline-none [field-sizing:content]"
              />
              <PermalinkEditor slug={state.slug} onChange={(slug) => update({ slug: slugify(slug), slugTouched: true })} />

              <div className="sticky top-0 z-10 mt-6 -mx-2">
                <Toolbar
                  editor={editor}
                  onLink={() => setDialog("link")}
                  onYoutube={() => setDialog("youtube")}
                  onImageUpload={(files) => insertFiles(editor, files)}
                  onImageLibrary={() => setMediaFor("content")}
                  onImageUrl={() => setDialog("image-url")}
                />
              </div>
              <div className="post-editor mt-4 rounded-2xl bg-white px-6 py-8 md:px-10 shadow-sm border border-slate-200">
                <EditorContent editor={editor} />
              </div>
              <p className="mt-3 text-right text-xs text-slate-500">
                {words.toLocaleString()} words · {readingMinutes(state.contentHtml)} min read
              </p>
            </div>
          )}
        </main>

        {/* Settings sidebar */}
        <aside className="hidden w-[340px] shrink-0 flex-col border-l border-slate-200 bg-white lg:flex">
          <div className="flex border-b border-slate-200">
            {(["post", "seo"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setSideTab(t)}
                className={`flex-1 px-4 py-3 text-sm font-semibold ${sideTab === t ? "border-b-2 border-primary text-primary" : "text-slate-500 hover:text-slate-800"}`}
              >
                {t === "post" ? "Post" : (
                  <span className="inline-flex items-center gap-2">SEO <ScoreDot rating={seo.rating} /></span>
                )}
              </button>
            ))}
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto">
            {sideTab === "post" ? (
              <PostSidebar
                state={state}
                update={update}
                categories={allCategories}
                onPickFeatured={() => setMediaFor("featured")}
                token={token}
                setNotice={setNotice}
              />
            ) : (
              <SeoSidebar state={state} update={update} seo={seo} />
            )}
          </div>
        </aside>
      </div>

      <MediaLibraryModal
        token={token}
        open={mediaFor !== null}
        onClose={() => setMediaFor(null)}
        title={mediaFor === "featured" ? "Choose featured image" : "Insert image"}
        selectLabel={mediaFor === "featured" ? "Set featured image" : "Insert into post"}
        onSelect={(m: MediaItem) => {
          if (mediaFor === "featured") update({ featuredImage: m.url, featuredImageAlt: m.alt || state.featuredImageAlt });
          else editor.chain().focus().setImage({ src: m.url, alt: m.alt }).run();
        }}
      />

      {dialog === "link" && (
        <InputDialog
          title="Insert link"
          label="URL"
          placeholder="https://… or /donate"
          initial={editor.getAttributes("link").href ?? ""}
          onClose={() => setDialog(null)}
          onSubmit={(url) => {
            if (!url) editor.chain().focus().extendMarkRange("link").unsetLink().run();
            else editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
          }}
        />
      )}
      {dialog === "youtube" && (
        <InputDialog
          title="Embed YouTube video"
          label="YouTube link"
          placeholder="https://www.youtube.com/watch?v=…"
          onClose={() => setDialog(null)}
          onSubmit={(url) => url && editor.chain().focus().setYoutubeVideo({ src: url }).run()}
        />
      )}
      {dialog === "image-url" && (
        <InputDialog
          title="Insert image from URL"
          label="Image URL"
          placeholder="https://…"
          secondLabel="Alt text (describe the image)"
          onClose={() => setDialog(null)}
          onSubmit={(url, alt) => url && editor.chain().focus().setImage({ src: url, alt: alt ?? "" }).run()}
        />
      )}
      {previewOpen && <PreviewOverlay state={state} html={editor.getHTML()} onClose={() => setPreviewOpen(false)} />}
    </div>
  );
}

// ─── Toolbar ───

function ToolButton({ active, disabled, onClick, title, children }: {
  active?: boolean; disabled?: boolean; onClick: () => void; title: string; children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      title={title}
      aria-label={title}
      disabled={disabled}
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className={`rounded-md p-2 transition-colors disabled:opacity-30 ${active ? "bg-primary text-white" : "text-slate-700 hover:bg-slate-100"}`}
    >
      {children}
    </button>
  );
}

function Divider() {
  return <span className="mx-1 h-6 w-px bg-slate-200" />;
}

export function Toolbar({ editor, onLink, onYoutube, onImageUpload, onImageLibrary, onImageUrl }: {
  editor: Editor;
  onLink: () => void;
  onYoutube: () => void;
  onImageUpload: (files: File[]) => void;
  onImageLibrary: () => void;
  onImageUrl: () => void;
}) {
  const s = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      p: e.isActive("paragraph"),
      h2: e.isActive("heading", { level: 2 }),
      h3: e.isActive("heading", { level: 3 }),
      h4: e.isActive("heading", { level: 4 }),
      bold: e.isActive("bold"),
      italic: e.isActive("italic"),
      underline: e.isActive("underline"),
      strike: e.isActive("strike"),
      code: e.isActive("code"),
      link: e.isActive("link"),
      bullet: e.isActive("bulletList"),
      ordered: e.isActive("orderedList"),
      quote: e.isActive("blockquote"),
      left: e.isActive({ textAlign: "left" }),
      center: e.isActive({ textAlign: "center" }),
      right: e.isActive({ textAlign: "right" }),
      canUndo: e.can().undo(),
      canRedo: e.can().redo(),
    }),
  });
  const [imgMenu, setImgMenu] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const c = () => editor.chain().focus();

  return (
    <div className="flex flex-wrap items-center gap-0.5 rounded-xl border border-slate-200 bg-white/95 p-1.5 shadow-sm backdrop-blur">
      <ToolButton title="Paragraph" active={s.p} onClick={() => c().setParagraph().run()}><Pilcrow className="h-4 w-4" /></ToolButton>
      <ToolButton title="Heading 2" active={s.h2} onClick={() => c().toggleHeading({ level: 2 }).run()}><Heading2 className="h-4 w-4" /></ToolButton>
      <ToolButton title="Heading 3" active={s.h3} onClick={() => c().toggleHeading({ level: 3 }).run()}><Heading3 className="h-4 w-4" /></ToolButton>
      <ToolButton title="Heading 4" active={s.h4} onClick={() => c().toggleHeading({ level: 4 }).run()}><Heading4 className="h-4 w-4" /></ToolButton>
      <Divider />
      <ToolButton title="Bold (Ctrl+B)" active={s.bold} onClick={() => c().toggleBold().run()}><Bold className="h-4 w-4" /></ToolButton>
      <ToolButton title="Italic (Ctrl+I)" active={s.italic} onClick={() => c().toggleItalic().run()}><Italic className="h-4 w-4" /></ToolButton>
      <ToolButton title="Underline (Ctrl+U)" active={s.underline} onClick={() => c().toggleUnderline().run()}><UnderlineIcon className="h-4 w-4" /></ToolButton>
      <ToolButton title="Strikethrough" active={s.strike} onClick={() => c().toggleStrike().run()}><Strikethrough className="h-4 w-4" /></ToolButton>
      <ToolButton title="Inline code" active={s.code} onClick={() => c().toggleCode().run()}><Code className="h-4 w-4" /></ToolButton>
      <Divider />
      <ToolButton title="Insert link (Ctrl+K)" active={s.link} onClick={onLink}><Link2 className="h-4 w-4" /></ToolButton>
      {s.link && <ToolButton title="Remove link" onClick={() => c().extendMarkRange("link").unsetLink().run()}><Link2Off className="h-4 w-4" /></ToolButton>}
      <Divider />
      <ToolButton title="Bulleted list" active={s.bullet} onClick={() => c().toggleBulletList().run()}><List className="h-4 w-4" /></ToolButton>
      <ToolButton title="Numbered list" active={s.ordered} onClick={() => c().toggleOrderedList().run()}><ListOrdered className="h-4 w-4" /></ToolButton>
      <ToolButton title="Quote" active={s.quote} onClick={() => c().toggleBlockquote().run()}><Quote className="h-4 w-4" /></ToolButton>
      <ToolButton title="Separator" onClick={() => c().setHorizontalRule().run()}><Minus className="h-4 w-4" /></ToolButton>
      <Divider />
      <ToolButton title="Align left" active={s.left} onClick={() => c().setTextAlign("left").run()}><AlignLeft className="h-4 w-4" /></ToolButton>
      <ToolButton title="Align center" active={s.center} onClick={() => c().setTextAlign("center").run()}><AlignCenter className="h-4 w-4" /></ToolButton>
      <ToolButton title="Align right" active={s.right} onClick={() => c().setTextAlign("right").run()}><AlignRight className="h-4 w-4" /></ToolButton>
      <Divider />
      <div className="relative">
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => setImgMenu((v) => !v)}
          className="inline-flex items-center gap-1 rounded-md px-2 py-2 text-slate-700 hover:bg-slate-100"
          title="Add image"
        >
          <ImageIcon className="h-4 w-4" /><ChevronDown className="h-3 w-3" />
        </button>
        {imgMenu && (
          <div className="absolute left-0 top-full z-20 mt-1 w-56 rounded-xl border border-slate-200 bg-white p-1 shadow-lg" onMouseLeave={() => setImgMenu(false)}>
            <MenuItem icon={<Upload className="h-4 w-4" />} label="Upload from device" onClick={() => { setImgMenu(false); fileInput.current?.click(); }} />
            <MenuItem icon={<ImagePlus className="h-4 w-4" />} label="Media library" onClick={() => { setImgMenu(false); onImageLibrary(); }} />
            <MenuItem icon={<Link2 className="h-4 w-4" />} label="Insert from URL" onClick={() => { setImgMenu(false); onImageUrl(); }} />
          </div>
        )}
        <input
          ref={fileInput}
          type="file"
          accept={ACCEPT_ATTR}
          multiple
          hidden
          onChange={(e) => {
            if (e.target.files?.length) onImageUpload(Array.from(e.target.files));
            e.target.value = "";
          }}
        />
      </div>
      <ToolButton title="Embed YouTube video" onClick={onYoutube}><YoutubeIcon className="h-4 w-4" /></ToolButton>
      <Divider />
      <ToolButton title="Clear formatting" onClick={() => c().unsetAllMarks().clearNodes().run()}><RemoveFormatting className="h-4 w-4" /></ToolButton>
      <ToolButton title="Undo (Ctrl+Z)" disabled={!s.canUndo} onClick={() => c().undo().run()}><Undo2 className="h-4 w-4" /></ToolButton>
      <ToolButton title="Redo (Ctrl+Shift+Z)" disabled={!s.canRedo} onClick={() => c().redo().run()}><Redo2 className="h-4 w-4" /></ToolButton>
    </div>
  );
}

function MenuItem({ icon, label, onClick }: { icon: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={onClick} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-slate-50">
      {icon} {label}
    </button>
  );
}

// ─── Permalink ───

function PermalinkEditor({ slug, onChange }: { slug: string; onChange: (s: string) => void }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(slug);
  return (
    <div className="mt-2 flex flex-wrap items-center gap-1 text-sm text-slate-500">
      <span>Permalink:</span>
      <span className="text-slate-400">panafricanwomenprojects.org/news/</span>
      {editing ? (
        <>
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") { onChange(draft); setEditing(false); } }}
            className="rounded border border-slate-300 px-2 py-0.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary"
            autoFocus
          />
          <button type="button" onClick={() => { onChange(draft); setEditing(false); }} className="rounded px-2 py-0.5 text-xs font-semibold text-primary hover:bg-primary/5">OK</button>
        </>
      ) : (
        <>
          <span className="font-medium text-slate-700">{slug || "…"}</span>
          <button type="button" onClick={() => { setDraft(slug); setEditing(true); }} className="rounded px-2 py-0.5 text-xs font-semibold text-primary hover:bg-primary/5">Edit</button>
        </>
      )}
    </div>
  );
}

// ─── Sidebars ───

function Panel({ title, children, defaultOpen = true }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <section className="border-b border-slate-200">
      <button type="button" onClick={() => setOpen((v) => !v)} className="flex w-full items-center justify-between px-5 py-3.5 text-sm font-semibold text-slate-800 hover:bg-slate-50">
        {title}
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="space-y-3 px-5 pb-5">{children}</div>}
    </section>
  );
}

const fieldClass = "w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary";
const labelClass = "block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1";

function PostSidebar({ state, update, categories, onPickFeatured, token, setNotice }: {
  state: EditorState;
  update: (p: Partial<EditorState>) => void;
  categories: string[];
  onPickFeatured: () => void;
  token: string;
  setNotice: (n: { kind: "ok" | "error"; text: string } | null) => void;
}) {
  const [tagDraft, setTagDraft] = useState("");
  const [uploading, setUploading] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const addTags = (raw: string) => {
    const next = raw.split(",").map((t) => t.trim()).filter(Boolean);
    if (next.length) update({ tags: [...new Set([...state.tags, ...next])].slice(0, 20) });
    setTagDraft("");
  };

  return (
    <>
      <Panel title="Publish">
        <div>
          <label className={labelClass}>Publish date</label>
          <input
            type="datetime-local"
            value={toLocalInput(state.publishedAt)}
            onChange={(e) => update({ publishedAt: e.target.value ? new Date(e.target.value).toISOString() : null })}
            className={fieldClass}
          />
          <p className="mt-1 text-xs text-slate-400">Leave empty to publish immediately. A future date schedules the post.</p>
        </div>
        <div>
          <label className={labelClass}>Author</label>
          <input value={state.author} onChange={(e) => update({ author: e.target.value })} className={fieldClass} />
        </div>
      </Panel>

      <Panel title="Featured image">
        {state.featuredImage ? (
          <div className="space-y-2">
            <img src={state.featuredImage} alt={state.featuredImageAlt} className="aspect-video w-full rounded-lg bg-slate-100 object-cover" />
            <div className="flex gap-2">
              <button type="button" onClick={onPickFeatured} className="flex-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold hover:bg-slate-50">Replace</button>
              <button type="button" onClick={() => update({ featuredImage: "", featuredImageAlt: "" })} className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50">Remove</button>
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            <button
              type="button"
              disabled={uploading}
              onClick={() => fileInput.current?.click()}
              className="flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-slate-200 bg-slate-50 text-sm text-slate-500 hover:border-gold hover:text-gold"
            >
              {uploading ? <Loader2 className="h-6 w-6 animate-spin" /> : <Upload className="h-6 w-6" />}
              {uploading ? "Uploading…" : "Upload from device"}
            </button>
            <button type="button" onClick={onPickFeatured} className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold hover:bg-slate-50">Choose from media library</button>
            <input
              ref={fileInput}
              type="file"
              accept={ACCEPT_ATTR}
              hidden
              onChange={async (e) => {
                const file = e.target.files?.[0];
                e.target.value = "";
                if (!file) return;
                setUploading(true);
                try {
                  const item = await uploadImage(file, token);
                  update({ featuredImage: item.url });
                } catch (err) {
                  setNotice({ kind: "error", text: err instanceof Error ? err.message : "Upload failed" });
                } finally {
                  setUploading(false);
                }
              }}
            />
          </div>
        )}
        <div>
          <label className={labelClass}>Or image URL</label>
          <input value={state.featuredImage} onChange={(e) => update({ featuredImage: e.target.value.trim() })} placeholder="https://…" className={fieldClass} />
        </div>
        <div>
          <label className={labelClass}>Alt text</label>
          <input value={state.featuredImageAlt} onChange={(e) => update({ featuredImageAlt: e.target.value })} placeholder="Describe the image" className={fieldClass} />
        </div>
      </Panel>

      <Panel title="Category & tags">
        <div>
          <label className={labelClass}>Category</label>
          <input list="pawp-categories" value={state.category} onChange={(e) => update({ category: e.target.value })} placeholder="Choose or type a new one" className={fieldClass} />
          <datalist id="pawp-categories">{categories.map((c) => <option key={c} value={c} />)}</datalist>
        </div>
        <div>
          <label className={labelClass}>Tags</label>
          <div className="flex flex-wrap gap-1.5 mb-2">
            {state.tags.map((t) => (
              <span key={t} className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs">
                {t}
                <button type="button" onClick={() => update({ tags: state.tags.filter((x) => x !== t) })} aria-label={`Remove ${t}`}><X className="h-3 w-3" /></button>
              </span>
            ))}
          </div>
          <input
            value={tagDraft}
            onChange={(e) => setTagDraft(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === ",") { e.preventDefault(); addTags(tagDraft); } }}
            onBlur={() => tagDraft && addTags(tagDraft)}
            placeholder="Type a tag and press Enter"
            className={fieldClass}
          />
        </div>
      </Panel>

      <Panel title="Excerpt">
        <textarea
          value={state.excerpt}
          onChange={(e) => update({ excerpt: e.target.value })}
          rows={4}
          maxLength={600}
          placeholder="Short summary shown on the News & Blog page"
          className={fieldClass}
        />
        <p className="text-xs text-slate-400">{state.excerpt.length}/600. Leave empty to use the start of the post.</p>
      </Panel>
    </>
  );
}

function ScoreDot({ rating }: { rating: "good" | "ok" | "bad" }) {
  const color = rating === "good" ? "bg-green-500" : rating === "ok" ? "bg-amber-400" : "bg-red-500";
  return <span className={`inline-block h-2.5 w-2.5 rounded-full ${color}`} />;
}

function LengthBar({ length, min, max }: { length: number; min: number; max: number }) {
  const pct = Math.min(100, (length / max) * 100);
  const color = length === 0 ? "bg-slate-200" : length >= min && length <= max ? "bg-green-500" : "bg-amber-400";
  return (
    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
      <div className={`h-full ${color} transition-all`} style={{ width: `${length > max ? 100 : pct}%` }} />
    </div>
  );
}

function SeoSidebar({ state, update, seo }: {
  state: EditorState;
  update: (p: Partial<EditorState>) => void;
  seo: ReturnType<typeof analyzeSeo>;
}) {
  const seoTitle = effectiveSeoTitle(state);
  const description = effectiveMetaDescription(state);
  const url = `${SITE}/news/${state.slug || "your-post"}`;
  return (
    <>
      <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-4">
        <ScoreDot rating={seo.rating} />
        <div>
          <p className="text-sm font-semibold">SEO score: {seo.score}/100</p>
          <p className="text-xs text-slate-500">{seo.rating === "good" ? "Great, this post is well optimised." : seo.rating === "ok" ? "Good start. Fix the orange items below." : "Needs work. Start with the red items."}</p>
        </div>
      </div>

      <Panel title="Focus keyphrase">
        <input value={state.focusKeyword} onChange={(e) => update({ focusKeyword: e.target.value })} placeholder="e.g. women voters Nigeria" className={fieldClass} />
        <p className="text-xs text-slate-400">The main phrase you want this post to rank for in Google.</p>
      </Panel>

      <Panel title="Search appearance">
        <div>
          <label className={labelClass}>SEO title</label>
          <input value={state.seoTitle} onChange={(e) => update({ seoTitle: e.target.value })} placeholder={state.title || "Defaults to the post title"} className={fieldClass} />
          <LengthBar length={seoTitle.length} min={30} max={SEO_TITLE_MAX} />
          <p className="mt-1 text-xs text-slate-400">{seoTitle.length}/{SEO_TITLE_MAX} characters</p>
        </div>
        <div>
          <label className={labelClass}>Slug</label>
          <input value={state.slug} onChange={(e) => update({ slug: slugify(e.target.value), slugTouched: true })} className={fieldClass} />
        </div>
        <div>
          <label className={labelClass}>Meta description</label>
          <textarea value={state.metaDescription} onChange={(e) => update({ metaDescription: e.target.value })} rows={4} placeholder="Summarise the post in 120–160 characters" className={fieldClass} />
          <LengthBar length={state.metaDescription.trim().length} min={META_MIN} max={META_MAX} />
          <p className="mt-1 text-xs text-slate-400">{state.metaDescription.trim().length}/{META_MAX} characters</p>
        </div>

        <div>
          <p className={labelClass}>Google preview</p>
          <div className="rounded-xl border border-slate-200 p-3 font-[Arial,sans-serif]">
            <p className="truncate text-xs text-slate-600">panafricanwomenprojects.org › news › {state.slug || "…"}</p>
            <p className="mt-1 text-[17px] leading-snug text-[#1a0dab] line-clamp-2">{seoTitle.length > SEO_TITLE_MAX ? `${seoTitle.slice(0, SEO_TITLE_MAX)}…` : seoTitle || "Post title"} | PAWP</p>
            <p className="mt-1 text-[13px] leading-snug text-slate-600 line-clamp-3">{description || "Add a meta description to control what appears here."}</p>
          </div>
        </div>

        <div>
          <p className={labelClass}>Social preview (WhatsApp, Facebook, X)</p>
          <div className="overflow-hidden rounded-xl border border-slate-200">
            {state.featuredImage ? (
              <img src={state.featuredImage} alt="" className="aspect-[1.91/1] w-full bg-slate-100 object-cover" />
            ) : (
              <div className="flex aspect-[1.91/1] w-full items-center justify-center bg-slate-100 text-xs text-slate-400">No featured image</div>
            )}
            <div className="bg-slate-50 p-3">
              <p className="text-[11px] uppercase text-slate-500">panafricanwomenprojects.org</p>
              <p className="text-sm font-semibold line-clamp-2">{seoTitle || "Post title"}</p>
              <p className="text-xs text-slate-500 line-clamp-2">{description}</p>
            </div>
          </div>
          <p className="mt-1 text-xs text-slate-400 break-all">{url}</p>
        </div>
      </Panel>

      <Panel title="SEO analysis">
        <ul className="space-y-2.5">
          {seo.checks.map((c) => (
            <li key={c.id} className="flex items-start gap-2.5 text-sm">
              <span className="mt-1.5"><ScoreDot rating={c.status} /></span>
              <span className="text-slate-700">{c.label}</span>
            </li>
          ))}
        </ul>
      </Panel>
    </>
  );
}

// ─── Dialogs ───

export function InputDialog({ title, label, placeholder, initial = "", secondLabel, onSubmit, onClose }: {
  title: string;
  label: string;
  placeholder?: string;
  initial?: string;
  secondLabel?: string;
  onSubmit: (value: string, second?: string) => void;
  onClose: () => void;
}) {
  const [value, setValue] = useState(initial);
  const [second, setSecond] = useState("");
  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-900/50 p-4" onMouseDown={onClose}>
      <form
        className="w-full max-w-md space-y-4 rounded-2xl bg-white p-6 shadow-2xl"
        onMouseDown={(e) => e.stopPropagation()}
        onSubmit={(e) => { e.preventDefault(); onSubmit(value.trim(), second.trim()); onClose(); }}
      >
        <h3 className="text-lg font-bold">{title}</h3>
        <div>
          <label className={labelClass}>{label}</label>
          <input value={value} onChange={(e) => setValue(e.target.value)} placeholder={placeholder} className={fieldClass} autoFocus />
        </div>
        {secondLabel && (
          <div>
            <label className={labelClass}>{secondLabel}</label>
            <input value={second} onChange={(e) => setSecond(e.target.value)} className={fieldClass} />
          </div>
        )}
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100">Cancel</button>
          <button type="submit" className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary/90">Apply</button>
        </div>
      </form>
    </div>
  );
}

function PreviewOverlay({ state, html, onClose }: { state: EditorState; html: string; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[90] overflow-y-auto bg-background">
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-3">
        <span className="text-sm font-semibold text-slate-600">Preview: this is how the post will look on the site</span>
        <button type="button" onClick={onClose} className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white"><X className="h-4 w-4" /> Close preview</button>
      </div>
      <article className="container-pa max-w-3xl py-16">
        <div className="text-xs uppercase tracking-widest text-gold font-semibold">
          {state.category || "Uncategorised"} · {new Date(state.publishedAt ?? Date.now()).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })} · {readingMinutes(html)} min read
        </div>
        <h1 className="mt-4 font-display text-4xl md:text-6xl leading-[1.05] text-balance">{state.title || "Untitled post"}</h1>
        {state.excerpt && <p className="mt-6 text-xl text-muted-foreground">{state.excerpt}</p>}
        {state.featuredImage && <img src={state.featuredImage} alt={state.featuredImageAlt} className="mt-10 w-full rounded-3xl object-cover aspect-[16/9]" />}
        <div className="post-content mt-10" dangerouslySetInnerHTML={{ __html: html }} />
      </article>
    </div>
  );
}
