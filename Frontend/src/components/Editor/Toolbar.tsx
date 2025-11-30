import { Editor } from '@tiptap/react'
import { useEditorState } from '../../hooks/useEditorState'
import FontToggle from './Toolbar/FontToggle';
import { Toolbar as AriaToolbar, ToolbarItem, ToolbarSeparator } from '@ariakit/react';
import { Undo2, Redo2, Bold, Italic, Underline, Strikethrough, AlignLeft, AlignCenter, AlignRight } from 'lucide-react';
import './Editor.css'
import SetHeadings from './Toolbar/SetHeadings';
import FontSize from './Toolbar/FontSize';
import { ParagraphIcon } from '@phosphor-icons/react';

type Props = {
    editor: Editor;
}


function Toolbar({ editor }: Props) {
    let { bold, italic, underline, strike } = useEditorState(editor);


    return (
        <AriaToolbar className="flex flex-wrap font-satoshi max-w-full items-center gap-1 text-slate-600 border border-slate-200 space-b-1 py-3 px-3 overflow-x-auto rounded-xl bg-white dark:bg-[#2a2d31] dark:shadow-md">
            <ToolbarItem className="rounded-md px-3 py-1 hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
                onClick={() => editor.commands.redo()}
            >
                <Undo2 size={16} strokeWidth={1.5} />
            </ToolbarItem>
            <ToolbarSeparator className="h-4 border-r border-slate-300 dark:border-[#464c52]" />
            <ToolbarItem onClick={() => editor.commands.undo()}
                className="rounded-md px-3 py-1  hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer">
                <Redo2 size={16} strokeWidth={1.5} />
            </ToolbarItem>
            <ToolbarSeparator className="h-4 border-r border-slate-300 dark:border-[#464c52]" />
            <FontToggle editor={editor} />
            <ToolbarSeparator className="h-4 border-r border-slate-300 dark:border-[#464c52]" />
            <FontSize editor={editor} />
            <ToolbarSeparator className="h-4 border-r border-slate-300 dark:border-[#464c52]" />
            <ToolbarItem onClick={() => editor.chain().toggleBold().run()}
                className={`rounded-md px-3 py-1  hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer
  ${bold ? 'text-blue-500 bg-blue-100 box-border border-blue-200 transition duration-100' : ''}`}
            >
                <Bold size={16} />
            </ToolbarItem>

            <ToolbarItem onClick={() => editor.chain().toggleItalic().run()}
                className={`rounded-md px-3 py-1  hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer
  ${italic ? 'text-blue-500 bg-blue-100 box-border border-blue-200 transition duration-100' : ''}`}
            >
                <Italic size={16} />
            </ToolbarItem>

            <ToolbarItem onClick={() => editor.chain().toggleUnderline().run()}
                className={`rounded-md px-3 py-1 hover:bg-black/3 dark:hover:bg-white/5  text-shadow-xs cursor-pointer box-border
  ${underline ? 'text-blue-500 bg-blue-100 box-border border-blue-200 transition duration-100' : ''}`}
            >
                <Underline size={16} />
            </ToolbarItem>
            <ToolbarItem onClick={() => editor.chain().toggleStrike().run()}
                className={`rounded-md px-3 py-1 hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer
  ${strike ? 'text-blue-500 bg-blue-100 box-border border-blue-200 transition duration-100' : ''}`}
            >
                <Strikethrough size={16} />
            </ToolbarItem>
            <ToolbarSeparator className="h-4 border-r border-slate-300 dark:border-[#464c52]" />

            <SetHeadings editor={editor} />
            <ToolbarSeparator className="h-4 border-r border-slate-300 dark:border-[#464c52]" />
            <ToolbarItem onClick={() => editor.chain().focus().setTextAlign("left").run()} className='rounded-md px-3 py-1 hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer'>
                <AlignLeft size={16} />
            </ToolbarItem>
            <ToolbarItem onClick={() => editor.chain().focus().setTextAlign("center").run()} className='rounded-md px-3 py-1 hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer'>
                <AlignCenter size={16} />
            </ToolbarItem>
            <ToolbarItem onClick={() => editor.chain().focus().setTextAlign("right").run()} className='rounded-md px-3 py-1 hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer'>
                <AlignRight size={16} />
            </ToolbarItem>
            <ToolbarSeparator className="h-4 border-r border-slate-300 dark:border-[#464c52]" />
            <ToolbarItem onClick={() => editor.chain().focus().setParagraph().run()} className='rounded-md px-3 py-1 hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer'>
                <ParagraphIcon size={16} />
            </ToolbarItem>
            <ToolbarSeparator className="h-4 border-r border-slate-300 dark:border-[#464c52]" />
        </AriaToolbar>

    )
}

export default Toolbar
