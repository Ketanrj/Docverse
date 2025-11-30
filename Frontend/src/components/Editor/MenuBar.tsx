import { type Editor } from "@tiptap/core";
import Toolbar from "./Toolbar";


interface MenuBarProps {
  editor: Editor
}

const MenuBar = ({ editor }: MenuBarProps) => {
  return (
    <section className="flex flex-row p-2 w-full border bg-slate-50 border-slate-100 ">
      <Toolbar editor={editor} />
    </section>
  )
}

export default MenuBar
