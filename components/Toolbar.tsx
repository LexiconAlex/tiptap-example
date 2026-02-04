"use client";

import { Editor } from "@tiptap/react";
import { Button } from "@/components/ui/button";

interface ToolbarProps {
  editor: Editor | null;
}

export default function Toolbar({ editor }: ToolbarProps) {
  if (!editor) return null;

  const btn = (active: boolean) => (active ? "bg-accent" : "");

  return (
    <div className="flex flex-wrap gap-1 p-2 border-b">
      <Button
        variant={"ghost"}
        size={"sm"}
        className={btn(editor.isActive("heading", { level: 1 }))}
        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
      >
        H1
      </Button>
      <Button
        variant={"ghost"}
        size={"sm"}
        className={btn(editor.isActive("heading", { level: 2 }))}
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
      >
        H2
      </Button>
      <Button
        variant={"ghost"}
        size={"sm"}
        className={btn(editor.isActive("heading", { level: 3 }))}
        onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
      >
        H3
      </Button>
      <span className="w-px bg-border mx-1" />
      <Button
        variant={"ghost"}
        size={"sm"}
        className={btn(editor.isActive("bold"))}
        onClick={() => editor.chain().focus().toggleBold().run()}
      >
        <b>B</b>
      </Button>
      <Button
        variant={"ghost"}
        size={"sm"}
        className={btn(editor.isActive("italic"))}
        onClick={() => editor.chain().focus().toggleItalic().run()}
      >
        <i>I</i>
      </Button>
      <Button
        variant={"ghost"}
        size={"sm"}
        className={btn(editor.isActive("strike"))}
        onClick={() => editor.chain().focus().toggleStrike().run()}
      >
        <s>S</s>
      </Button>
      <Button
        variant={"ghost"}
        size={"sm"}
        className={btn(editor.isActive("code"))}
        onClick={() => editor.chain().focus().toggleCode().run()}
      >
        &lt;/&gt;
      </Button>
      <span className="w-px bg-border mx-1" />
      <Button
        variant={"ghost"}
        size={"sm"}
        className={btn(editor.isActive("bulletList"))}
        onClick={() => editor.chain().focus().toggleBulletList().run()}
      >
        &bull; List
      </Button>
      <Button
        variant={"ghost"}
        size={"sm"}
        className={btn(editor.isActive("orderedList"))}
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
      >
        1. List
      </Button>
      <span className="w-px bg-border mx-1" />
      <Button
        variant={"ghost"}
        size={"sm"}
        className={btn(editor.isActive("blockquote"))}
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
      >
        &quot;
      </Button>
      <Button
        variant={"ghost"}
        size={"sm"}
        className={btn(editor.isActive("codeBlock"))}
        onClick={() => editor.chain().focus().toggleCodeBlock().run()}
      >
        {"{}"}
      </Button>{" "}
      <Button
        variant={"ghost"}
        size={"sm"}
        onClick={() => editor.chain().focus().setHorizontalRule().run()}
      >
        {">-"}
      </Button>
    </div>
  );
}
