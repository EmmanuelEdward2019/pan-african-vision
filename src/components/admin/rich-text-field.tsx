import { useEffect, useRef, useState } from "react";
import { EditorContent, useEditor, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import TextAlign from "@tiptap/extension-text-align";
import Placeholder from "@tiptap/extension-placeholder";
import Youtube from "@tiptap/extension-youtube";
import { Loader2 } from "lucide-react";

import { uploadImage } from "@/lib/image-upload";
import { MediaLibraryModal } from "./media-library";
import { InputDialog, Toolbar } from "./post-editor";

/** Rich text editor (same toolbar as the blog editor) for use inside forms. */
export function RichTextField({
  token,
  initialHtml,
  onChange,
  placeholder = "Write the full event description…",
}: {
  token: string;
  initialHtml: string;
  onChange: (html: string) => void;
  placeholder?: string;
}) {
  const [dialog, setDialog] = useState<null | "link" | "youtube" | "image-url">(null);
  const [libraryOpen, setLibraryOpen] = useState(false);
  const [uploading, setUploading] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const editorRef = useRef<Editor | null>(null);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  const insertFiles = async (editor: Editor, files: File[], pos?: number) => {
    for (const file of files) {
      setUploading((n) => n + 1);
      try {
        const item = await uploadImage(file, token);
        const chain = editor.chain().focus();
        (pos !== undefined
          ? chain.insertContentAt(pos, { type: "image", attrs: { src: item.url, alt: item.alt } })
          : chain.setImage({ src: item.url, alt: item.alt })
        ).run();
      } catch (e) {
        setError(e instanceof Error ? e.message : "Upload failed");
      } finally {
        setUploading((n) => n - 1);
      }
    }
  };

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3, 4] },
        link: { openOnClick: false, autolink: true, defaultProtocol: "https" },
      }),
      Image.configure({ inline: false }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Placeholder.configure({ placeholder }),
      Youtube.configure({ nocookie: true, allowFullscreen: true, width: 640, height: 360 }),
    ],
    content: initialHtml,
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
        insertFiles(editorRef.current, files, view.posAtCoords({ left: event.clientX, top: event.clientY })?.pos);
        return true;
      },
    },
    onUpdate: ({ editor: e }) => onChangeRef.current(e.getHTML()),
  });
  editorRef.current = editor;

  // Load content once it arrives (e.g. after fetching an existing event).
  const loaded = useRef(false);
  useEffect(() => {
    if (editor && !loaded.current && initialHtml) {
      editor.commands.setContent(initialHtml, { emitUpdate: false });
      loaded.current = true;
    }
  }, [editor, initialHtml]);

  if (!editor) return null;

  return (
    <div>
      <Toolbar
        editor={editor}
        onLink={() => setDialog("link")}
        onYoutube={() => setDialog("youtube")}
        onImageUpload={(files) => insertFiles(editor, files)}
        onImageLibrary={() => setLibraryOpen(true)}
        onImageUrl={() => setDialog("image-url")}
      />
      <div className="post-editor mt-2 rounded-xl border border-slate-200 bg-white px-5 py-4 [&_.ProseMirror]:min-h-[220px] [&_.post-content]:text-base">
        <EditorContent editor={editor} />
      </div>
      {uploading > 0 && (
        <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-primary"><Loader2 className="h-3.5 w-3.5 animate-spin" /> Uploading image…</p>
      )}
      {error && <p className="mt-2 text-xs text-red-600">{error}</p>}

      <MediaLibraryModal
        token={token}
        open={libraryOpen}
        onClose={() => setLibraryOpen(false)}
        title="Insert image"
        selectLabel="Insert"
        onSelect={(m) => editor.chain().focus().setImage({ src: m.url, alt: m.alt }).run()}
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
    </div>
  );
}
