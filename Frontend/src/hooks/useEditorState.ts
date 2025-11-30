import { useEffect, useState } from "react";
import { Editor } from "@tiptap/core";
import '../components/Editor/Editor.css'

export function useEditorState(editor : Editor) {
  const [state, setState] = useState({
    bold: false,
    italic: false,
    underline: false,
    heading: null,
    strike: false,
    font: null,
    left: false,
    right: false,
    center: false,
  });

  useEffect(() => {
    if (!editor) return;

    const updateHandler = () => {
      setState({
        bold: editor.isActive("bold"),
        italic: editor.isActive("italic"),
        underline: editor.isActive("underline"),
        heading: editor.isActive("heading") ? editor.getAttributes("heading").level : null,
        strike: editor.isActive("strike"),
        font: editor.isActive("textStyle") ? editor.getAttributes("textStyle").fontFamily : null,
        left: editor.isActive({ textAlign: 'left' }),
        right: editor.isActive({ textAlign: 'right' }),
        center: editor.isActive({ textAlign: 'center' }),
      });
    };

    editor.on("selectionUpdate", updateHandler);
    editor.on("transaction", updateHandler);

    // Run once initially
    updateHandler();

    return () => {
      editor.off("selectionUpdate", updateHandler);
      editor.off("transaction", updateHandler);
    };
  }, [editor]);

  return state;
}
