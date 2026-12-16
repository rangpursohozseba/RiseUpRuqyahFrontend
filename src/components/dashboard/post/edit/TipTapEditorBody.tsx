"use client";

import React, { useEffect, useRef, useState } from "react";
import { useEditor, useEditorState, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import TextAlign from "@tiptap/extension-text-align";
import Underline from "@tiptap/extension-underline";
import { TextStyle } from "@tiptap/extension-text-style";
import FontFamily from "@tiptap/extension-font-family";
import { Color } from "@tiptap/extension-color";
import Highlight from "@tiptap/extension-highlight";
import { AlignedImage, ImageAlign } from "@/lib/tiptap/AlignedImage";
import { FontSize } from "@/lib/tiptap/FontSize";
import { TextDirection, TextDirectionValue } from "@/lib/tiptap/TextDirection";

import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Strikethrough,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Link as LinkIcon,
  ImagePlus,
  AlignLeft,
  AlignCenter,
  AlignRight,
  PilcrowLeft,
  PilcrowRight,
  Undo2,
  Redo2,
  Highlighter,
  RemoveFormatting,
  Minus,
  ChevronDown,
  RotateCcw,
  Pipette,
} from "lucide-react";

export const ARTICLE_CONTENT_STYLES =
  "text-foreground text-sm sm:text-base leading-7 " +
  "[&_h2]:font-serif [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mt-6 [&_h2]:mb-3 [&_h2]:text-primary " +
  "[&_h3]:font-serif [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:mt-5 [&_h3]:mb-2 " +
  "[&_p]:mb-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-4 " +
  "[&_ul[dir='rtl']]:pr-6 [&_ul[dir='rtl']]:pl-0 [&_ol[dir='rtl']]:pr-6 [&_ol[dir='rtl']]:pl-0 " +
  "[&_[dir='rtl']]:font-arabic [&_[dir='rtl']]:text-lg sm:[&_[dir='rtl']]:text-xl [&_[dir='rtl']]:leading-loose " +
  "[&_blockquote]:border-l-4 [&_blockquote]:border-secondary [&_blockquote]:bg-muted/40 [&_blockquote]:pl-4 [&_blockquote]:py-2 [&_blockquote]:my-4 [&_blockquote]:italic " +
  "[&_blockquote[dir='rtl']]:border-l-0 [&_blockquote[dir='rtl']]:border-r-4 [&_blockquote[dir='rtl']]:border-primary [&_blockquote[dir='rtl']]:pr-4 [&_blockquote[dir='rtl']]:pl-3 [&_blockquote[dir='rtl']]:not-italic " +
  "[&_hr]:border-border [&_hr]:my-6 " +
  "[&_mark]:rounded [&_mark]:px-1 [&_mark]:bg-accent/35 [&_mark]:text-foreground " +
  "[&_a]:text-primary [&_a]:underline " +
  "[&_img]:block [&_img]:rounded-xl [&_img]:border [&_img]:border-border [&_img]:my-4 [&_img]:max-h-96 [&_img]:object-cover " +
  "[&_img[data-align='left']]:mr-auto [&_img[data-align='left']]:ml-0 " +
  "[&_img[data-align='center']]:mx-auto " +
  "[&_img[data-align='right']]:ml-auto [&_img[data-align='right']]:mr-0 " +
  "[&_img.ProseMirror-selectednode]:ring-2 [&_img.ProseMirror-selectednode]:ring-primary";

const FONT_FAMILIES = [
  { label: "Sans (Inter)", value: "" },
  { label: "Serif (Playfair)", value: "var(--font-serif), Georgia, serif" },
  { label: "Arabic (Amiri)", value: "var(--font-arabic), serif" },
];

const FONT_SIZES = [
  { label: "Size", value: "" },
  { label: "14px", value: "14px" },
  { label: "16px", value: "16px" },
  { label: "18px", value: "18px" },
  { label: "20px", value: "20px" },
  { label: "24px", value: "24px" },
  { label: "28px", value: "28px" },
  { label: "32px", value: "32px" },
];

const COLOR_PRESETS = [
  "#1B6279",
  "#F57E20",
  "#F1A64D",
  "#653434",
  "#15803D",
  "#0F172A",
  "#334155",
  "#64748B",
  "#B91C1C",
  "#1D4ED8",
];

export default function TipTapEditorBody({
  content,
  onChange,
}: {
  content: string;
  onChange: (htmlContent: string) => void;
}) {
  const [colorOpen, setColorOpen] = useState(false);
  const [hexInput, setHexInput] = useState("#1B6279");
  const colorPopoverRef = useRef<HTMLDivElement>(null);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
      }),
      TextStyle,
      FontFamily,
      FontSize,
      Color,
      Highlight.configure({ multicolor: false }),
      Underline,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: "text-primary underline font-medium hover:text-secondary",
        },
      }),
      AlignedImage,
      TextAlign.configure({
        types: ["heading", "paragraph", "blockquote"],
      }),
      TextDirection,
      Placeholder.configure({
        placeholder: "Write your article content, Ruqyah guidance, or reflections...",
      }),
    ],
    content,
    editorProps: {
      attributes: {
        class: `min-h-full p-5 bg-background focus:outline-none ${ARTICLE_CONTENT_STYLES}`,
      },
      transformPastedHTML(html) {
        return html
          .replace(/<h1(\b[^>]*)>/gi, "<h2$1>")
          .replace(/<\/h1>/gi, "</h2>")
          .replace(/<h4(\b[^>]*)>/gi, "<h3$1>")
          .replace(/<\/h4>/gi, "</h3>")
          .replace(
            /<span[^>]*font-weight:\s*(bold|[6-9]00)[^>]*>(.*?)<\/span>/gi,
            "<strong>$2</strong>"
          )
          .replace(/<span[^>]*font-style:\s*italic[^>]*>(.*?)<\/span>/gi, "<em>$1</em>");
      },
    },
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  const toolbarState = useEditorState({
    editor,
    selector: ({ editor: e }) => {
      if (!e) {
        return {
          bold: false,
          italic: false,
          underline: false,
          strike: false,
          highlight: false,
          h2: false,
          h3: false,
          bulletList: false,
          orderedList: false,
          blockquote: false,
          link: false,
          fontFamily: "",
          fontSize: "",
          color: "",
          dir: null as TextDirectionValue | null,
          alignLeft: false,
          alignCenter: false,
          alignRight: false,
          canUndo: false,
          canRedo: false,
        };
      }

      const isImg = e.isActive("image");
      const imgAlign = isImg ? e.getAttributes("image").align : null;
      const textStyleAttrs = e.getAttributes("textStyle");
      const currentDir =
        e.getAttributes("paragraph").dir ||
        e.getAttributes("heading").dir ||
        e.getAttributes("blockquote").dir ||
        e.getAttributes("bulletList").dir ||
        e.getAttributes("orderedList").dir ||
        null;

      return {
        bold: e.isActive("bold"),
        italic: e.isActive("italic"),
        underline: e.isActive("underline"),
        strike: e.isActive("strike"),
        highlight: e.isActive("highlight"),
        h2: e.isActive("heading", { level: 2 }),
        h3: e.isActive("heading", { level: 3 }),
        bulletList: e.isActive("bulletList"),
        orderedList: e.isActive("orderedList"),
        blockquote: e.isActive("blockquote"),
        link: e.isActive("link"),
        fontFamily: textStyleAttrs.fontFamily || "",
        fontSize: textStyleAttrs.fontSize || "",
        color: textStyleAttrs.color || "",
        dir: currentDir as TextDirectionValue | null,
        alignLeft: isImg ? imgAlign === "left" : e.isActive({ textAlign: "left" }),
        alignCenter: isImg ? imgAlign === "center" : e.isActive({ textAlign: "center" }),
        alignRight: isImg ? imgAlign === "right" : e.isActive({ textAlign: "right" }),
        canUndo: e.can().undo(),
        canRedo: e.can().redo(),
      };
    },
  });

  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content, { emitUpdate: false });
    }
  }, [content, editor]);

  useEffect(() => {
    if (toolbarState?.color) {
      setHexInput(toolbarState.color.toUpperCase());
    }
  }, [toolbarState?.color]);

  useEffect(() => {
    if (!colorOpen) return;
    const handleOutsideClick = (event: MouseEvent) => {
      if (colorPopoverRef.current && !colorPopoverRef.current.contains(event.target as Node)) {
        setColorOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [colorOpen]);

  const applyColor = (value: string) => {
    if (!editor) return;
    setHexInput(value.toUpperCase());
    editor.chain().focus().setColor(value).run();
  };

  const resetColor = () => {
    if (!editor) return;
    editor.chain().focus().unsetColor().run();
    setColorOpen(false);
  };

  const handleHexSubmit = (raw: string) => {
    setHexInput(raw);
    const normalized = raw.startsWith("#") ? raw : `#${raw}`;
    if (/^#[0-9A-Fa-f]{6}$/.test(normalized)) {
      editor?.chain().focus().setColor(normalized).run();
    }
  };

  const handleDirection = (dir: "ltr" | "rtl") => {
    if (!editor) return;
    if (toolbarState?.dir === dir) {
      editor.chain().focus().unsetTextDirection().run();
    } else {
      editor.chain().focus().setTextDirection(dir).run();
    }
  };

  const handleAlign = (align: ImageAlign) => {
    if (!editor) return;
    if (editor.isActive("image")) {
      editor.chain().focus().setImageAlign(align).run();
    } else {
      editor.chain().focus().setTextAlign(align).run();
    }
  };

  const setLink = () => {
    if (!editor) return;
    const previousUrl = editor.getAttributes("link").href;
    const url = window.prompt("Enter URL:", previousUrl || "https://");

    if (url === null) return;
    if (url === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }

    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  };

  const addImage = () => {
    if (!editor) return;
    const url = window.prompt("Enter image URL (e.g. https://cdn.smaht.top/...):");
    if (url) {
      editor.chain().focus().setImage({ src: url }).run();
    }
  };

  const toolbarBtn = (active: boolean) =>
    `p-1.5 rounded-md transition-colors ${
      active
        ? "bg-primary text-primary-foreground"
        : "text-muted-foreground hover:bg-muted hover:text-foreground"
    }`;

  return (
    <>
      {editor && toolbarState && (
        <div className="border-border bg-card flex shrink-0 flex-wrap items-center gap-1 border-b px-3 py-2">
          {/* Font Family Selector */}
          <select
            aria-label="Font family"
            value={toolbarState.fontFamily}
            onChange={(e) => {
              const val = e.target.value;
              if (val) {
                editor.chain().focus().setFontFamily(val).run();
              } else {
                editor.chain().focus().unsetFontFamily().run();
              }
            }}
            className="border-border bg-background text-foreground focus:ring-primary h-7 rounded-md border px-2 text-xs font-medium focus:ring-1 focus:outline-none"
          >
            {FONT_FAMILIES.map((font) => (
              <option key={font.label} value={font.value}>
                {font.label}
              </option>
            ))}
          </select>

          {/* Font Size Selector */}
          <select
            aria-label="Font size"
            value={toolbarState.fontSize}
            onChange={(e) => {
              const val = e.target.value;
              if (val) {
                editor.chain().focus().setFontSize(val).run();
              } else {
                editor.chain().focus().unsetFontSize().run();
              }
            }}
            className="border-border bg-background text-foreground focus:ring-primary h-7 rounded-md border px-2 text-xs font-medium focus:ring-1 focus:outline-none"
          >
            {FONT_SIZES.map((size) => (
              <option key={size.label} value={size.value}>
                {size.label}
              </option>
            ))}
          </select>

          <span className="bg-border mx-1 h-4 w-px" />

          {/* Inline Marks */}
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleBold().run()}
            className={toolbarBtn(toolbarState.bold)}
            title="Bold"
          >
            <Bold className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleItalic().run()}
            className={toolbarBtn(toolbarState.italic)}
            title="Italic"
          >
            <Italic className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleUnderline().run()}
            className={toolbarBtn(toolbarState.underline)}
            title="Underline"
          >
            <UnderlineIcon className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleStrike().run()}
            className={toolbarBtn(toolbarState.strike)}
            title="Strikethrough"
          >
            <Strikethrough className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleHighlight().run()}
            className={toolbarBtn(toolbarState.highlight)}
            title="Highlight"
          >
            <Highlighter className="h-4 w-4" />
          </button>

          {/* Generic Color Picker Popover */}
          <div className="relative" ref={colorPopoverRef}>
            <button
              type="button"
              onClick={() => setColorOpen((prev) => !prev)}
              title="Text color"
              aria-expanded={colorOpen}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-bold transition-colors ${
                colorOpen || toolbarState.color
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <span className="flex flex-col items-center leading-none">
                <span className="font-serif text-sm">A</span>
                <span
                  className="mt-0.5 h-1 w-3.5 rounded-full"
                  style={{
                    backgroundColor: toolbarState.color || "var(--foreground)",
                  }}
                />
              </span>
              <ChevronDown className="h-3 w-3 opacity-70" />
            </button>

            {colorOpen && (
              <div className="bg-card border-border absolute top-full left-0 z-30 mt-1.5 w-56 space-y-3 rounded-xl border p-3 shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground text-[11px] font-semibold tracking-wider uppercase">
                    Text Color
                  </span>
                  <button
                    type="button"
                    onClick={resetColor}
                    className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-xs"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Default
                  </button>
                </div>

                <div className="grid grid-cols-5 gap-1.5">
                  {COLOR_PRESETS.map((preset) => {
                    const isActive = toolbarState.color.toLowerCase() === preset.toLowerCase();
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => {
                          applyColor(preset);
                          setColorOpen(false);
                        }}
                        title={preset}
                        className={`h-7 w-full rounded-md border transition-transform hover:scale-105 ${
                          isActive
                            ? "ring-primary border-white ring-2 ring-offset-1"
                            : "border-border"
                        }`}
                        style={{ backgroundColor: preset }}
                      />
                    );
                  })}
                </div>

                <div className="border-border flex items-center gap-2 border-t pt-2.5">
                  <label
                    title="Open custom color wheel"
                    className="border-border relative flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-md border"
                    style={{
                      backgroundColor: toolbarState.color || hexInput,
                    }}
                  >
                    <Pipette className="h-3.5 w-3.5 text-white drop-shadow" />
                    <input
                      type="color"
                      value={
                        /^#[0-9A-Fa-f]{6}$/.test(toolbarState.color || hexInput)
                          ? toolbarState.color || hexInput
                          : "#1B6279"
                      }
                      onChange={(e) => applyColor(e.target.value)}
                      className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                    />
                  </label>

                  <input
                    type="text"
                    value={hexInput}
                    onChange={(e) => handleHexSubmit(e.target.value)}
                    placeholder="#1B6279"
                    maxLength={7}
                    aria-label="Hex color code"
                    className="border-border bg-background text-foreground focus:ring-primary h-8 w-full rounded-md border px-2.5 font-mono text-xs uppercase focus:ring-1 focus:outline-none"
                  />
                </div>
              </div>
            )}
          </div>

          <span className="bg-border mx-1 h-4 w-px" />

          {/* Headings */}
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
            className={toolbarBtn(toolbarState.h2)}
            title="Heading 2"
          >
            <Heading2 className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
            className={toolbarBtn(toolbarState.h3)}
            title="Heading 3"
          >
            <Heading3 className="h-4 w-4" />
          </button>

          <span className="bg-border mx-1 h-4 w-px" />

          {/* Lists, Blockquote & Divider */}
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            className={toolbarBtn(toolbarState.bulletList)}
            title="Bullet List"
          >
            <List className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
            className={toolbarBtn(toolbarState.orderedList)}
            title="Numbered List"
          >
            <ListOrdered className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleBlockquote().run()}
            className={toolbarBtn(toolbarState.blockquote)}
            title="Quote / Hadith Callout"
          >
            <Quote className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().setHorizontalRule().run()}
            className={toolbarBtn(false)}
            title="Section Divider"
          >
            <Minus className="h-4 w-4" />
          </button>

          <span className="bg-border mx-1 h-4 w-px" />

          {/* Text Direction (LTR / RTL for Arabic & Duas) */}
          <button
            type="button"
            onClick={() => handleDirection("ltr")}
            className={toolbarBtn(toolbarState.dir === "ltr")}
            title="Left-to-Right (LTR)"
          >
            <PilcrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => handleDirection("rtl")}
            className={toolbarBtn(toolbarState.dir === "rtl")}
            title="Right-to-Left (RTL / Arabic)"
          >
            <PilcrowRight className="h-4 w-4" />
          </button>

          <span className="bg-border mx-1 h-4 w-px" />

          {/* Alignment */}
          <button
            type="button"
            onClick={() => handleAlign("left")}
            className={toolbarBtn(toolbarState.alignLeft)}
            title="Align Left"
          >
            <AlignLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => handleAlign("center")}
            className={toolbarBtn(toolbarState.alignCenter)}
            title="Align Center"
          >
            <AlignCenter className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => handleAlign("right")}
            className={toolbarBtn(toolbarState.alignRight)}
            title="Align Right"
          >
            <AlignRight className="h-4 w-4" />
          </button>

          <span className="bg-border mx-1 h-4 w-px" />

          {/* Links, Images & Clear Formatting */}
          <button
            type="button"
            onClick={setLink}
            className={toolbarBtn(toolbarState.link)}
            title="Insert Link"
          >
            <LinkIcon className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={addImage}
            className={toolbarBtn(false)}
            title="Insert Image"
          >
            <ImagePlus className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() =>
              editor.chain().focus().unsetAllMarks().unsetTextDirection().clearNodes().run()
            }
            className={toolbarBtn(false)}
            title="Clear Formatting"
          >
            <RemoveFormatting className="h-4 w-4" />
          </button>

          {/* Undo / Redo */}
          <div className="ml-auto flex items-center gap-1">
            <button
              type="button"
              onClick={() => editor.chain().focus().undo().run()}
              disabled={!toolbarState.canUndo}
              className="text-muted-foreground hover:bg-muted hover:text-foreground rounded-md p-1.5 disabled:opacity-40"
              title="Undo"
            >
              <Undo2 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => editor.chain().focus().redo().run()}
              disabled={!toolbarState.canRedo}
              className="text-muted-foreground hover:bg-muted hover:text-foreground rounded-md p-1.5 disabled:opacity-40"
              title="Redo"
            >
              <Redo2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      <div className="bg-background flex-1 overflow-y-auto">
        <EditorContent editor={editor} className="h-full" />
      </div>
    </>
  );
}
