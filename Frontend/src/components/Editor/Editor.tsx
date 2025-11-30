import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import TextAlign from '@tiptap/extension-text-align'
import {FontSize, TextStyle} from '@tiptap/extension-text-style'
import FontFamily from '@tiptap/extension-font-family'
import MenuBar from './MenuBar'
import './Editor.css'
import Heading from '@tiptap/extension-heading'
import Breadcrumb from './Breadcrumb'

const Editor = () => {
  const editor = useEditor({

    immediatelyRender: true,

    extensions: [
      StarterKit,
      Heading.configure({
        levels: [1, 2, 3, 4, 5, 6]
      }),
      TextAlign.configure({
        types: ['paragraph'],
      }),
      FontSize,
      TextStyle,
      FontFamily.configure({
        types: ['textStyle'],
      }),
    ],
    editorProps: {
      attributes: {
        class: "min-h-[156px] border border-gray-200 rounded-md bg-slate-50 py-2 px-3 focus:outline-1 h-full outline-slate-400",
      },
    },
    content: `
      <p>My Google Docs-like Editor<p>
      <p>Type here...</p>
    `,
  })

  if (!editor) return null

  return (
    <section className="flex flex-col w-full h-screen focus:outline-1 outline-slate-400">
      <Breadcrumb/>
      <MenuBar editor={editor} />
      <EditorContent editor={editor} className='p-2' />
    </section>
  )
}

export default Editor
