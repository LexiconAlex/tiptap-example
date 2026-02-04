"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import Toolbar from "./Toolbar";

interface TipTapEditorProps {
  content?: string;
  onUpdate: (content: string) => void;
  placeholder?: string;
}

export default function TipTapEditor({
  content = "",
  onUpdate,
  placeholder = "Write something here",
}: TipTapEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
      }),
      Placeholder.configure({
        placeholder,
      }),
    ],
    editorProps: {
      attributes: {
        class:
          "prose prose-sm sm:prose-base lg:prose-lg xl:prose-2xl m-5 focus:outline-none",
      },
    },
    content,
    onUpdate: ({ editor }) => {
      onUpdate?.(editor.getHTML());
    },
    immediatelyRender: false,
  });
  return (
    <div>
      <Toolbar editor={editor} />
      <EditorContent editor={editor} className="p4" />
    </div>
  );
}
