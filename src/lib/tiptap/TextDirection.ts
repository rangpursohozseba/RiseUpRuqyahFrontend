import { Extension, type CommandProps, type Range } from "@tiptap/core";

export type TextDirectionValue = "ltr" | "rtl" | "auto";

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    customTextDirection: {
      unsetTextDirection: () => ReturnType;
    };
  }
}

export const TextDirection = Extension.create({
  name: "textDirection",

  addOptions() {
    return {
      types: ["heading", "paragraph", "blockquote", "bulletList", "orderedList"],
    };
  },

  addGlobalAttributes() {
    return [
      {
        types: this.options.types,
        attributes: {
          dir: {
            default: null,
            parseHTML: (element) => element.getAttribute("dir") || null,
            renderHTML: (attributes) => {
              if (!attributes.dir) {
                return {};
              }
              return { dir: attributes.dir };
            },
          },
        },
      },
    ];
  },

  addCommands() {
    return {
      setTextDirection:
        (direction: TextDirectionValue, position?: number | Range) =>
        ({ state, tr, dispatch }: CommandProps): boolean => {
          const from =
            typeof position === "number"
              ? position
              : position
                ? position.from
                : state.selection.from;
          const to =
            typeof position === "number" ? position : position ? position.to : state.selection.to;

          let updated = false;

          state.doc.nodesBetween(from, to, (node, pos) => {
            if (this.options.types.includes(node.type.name)) {
              if (dispatch) {
                tr.setNodeMarkup(pos, undefined, {
                  ...node.attrs,
                  dir: direction,
                });
              }
              updated = true;
            }
          });

          return updated;
        },

      unsetTextDirection:
        () =>
        ({ state, tr, dispatch }: CommandProps): boolean => {
          const { from, to } = state.selection;
          let updated = false;

          state.doc.nodesBetween(from, to, (node, pos) => {
            if (this.options.types.includes(node.type.name) && node.attrs.dir) {
              if (dispatch) {
                const { dir: _removed, ...restAttrs } = node.attrs;
                tr.setNodeMarkup(pos, undefined, {
                  ...restAttrs,
                  dir: null,
                });
              }
              updated = true;
            }
          });

          return updated;
        },
    };
  },
});
