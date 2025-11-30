import { Editor } from '@tiptap/core'
import { PlusIcon } from '@phosphor-icons/react'
import { MinusIcon } from 'lucide-react'
import { useEffect, useState, type ChangeEvent } from 'react'

type Props = {
    editor: Editor
}

const MIN_FONT_SIZE = 1
const MAX_FONT_SIZE = 96

function FontSize({ editor }: Props) {
    const [fontSize, setFontSize] = useState(16) // default font size in px

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        let value = parseInt(e.target.value, 10)
        if (isNaN(value)) return
        value = Math.max(MIN_FONT_SIZE, Math.min(MAX_FONT_SIZE, value));
        setFontSize(value)
    }

    const applyFontSize = () => {
        editor.chain().focus().setFontSize(`${fontSize}px`).run()
    }

    const increaseFont = () => {
        let newSize = fontSize + 2
        newSize = Math.min(newSize, MAX_FONT_SIZE);
        setFontSize(newSize)
        editor.chain().focus().setFontSize(`${newSize}px`).run()
    }

    const decreaseFont = () => {
        let newSize = fontSize > 2 ? fontSize - 2 : fontSize
        newSize = Math.max(newSize, MIN_FONT_SIZE);
        setFontSize(newSize)
        editor.chain().setFontSize(`${newSize}px`).run()
    }

    const getCurrentFontSize = () => {
        const attributes = editor.getAttributes('textStyle')
        if (attributes?.fontSize) {
            return parseInt(attributes.fontSize, 10);
        }
        return 16;
    }

    useEffect(() => {
        if (!editor) return

        const UpdateFontSize = () => {
            setFontSize(getCurrentFontSize())
        }

        editor.on("selectionUpdate", UpdateFontSize)
        editor.on("transaction", UpdateFontSize)

        return () => {
            editor.off("selectionUpdate", UpdateFontSize)
            editor.off("transaction", UpdateFontSize)
        }
    }, [editor])



    return (
        <div className="flex items-center gap-2 px-2 z-[2000]">
            <button
                className="flex px-2 py-1 hover:shadow-2xs drop-shadow-slate-100 dark:hover:bg-white/5 cursor-pointer border rounded-full border-slate-200 bg-slate-100"
                onClick={decreaseFont}
            >
                <MinusIcon size={16} />
            </button>

            <div className="relative flex w-[2rem]  border border-slate-200 justify-center items-center px-2 rounded text-center focus:outline-1 focus:outline-blue-400 ">
                <input
                className="flex appearance-none outline-none w-full  justify-center items-center"
                value={fontSize}
                onChange={handleChange}
                onBlur={applyFontSize}
                onKeyDown={(e) => e.key === "Enter" && applyFontSize()}
            />
            </div>
            <button
                className="flex px-2 py-1 border hover:shadow-2xs shadow-slate-100 dark:hover:bg-white/5 cursor-pointer rounded-full border-slate-200 bg-slate-100"
                onClick={increaseFont}
            >
                <PlusIcon size={16} />
            </button>
        </div>
    )
}

export default FontSize
