import { SelectProvider, SelectItem, SelectPopover, Select } from '@ariakit/react'
import React from 'react'
import { type Editor } from '@tiptap/core'
import { ChevronDown } from 'lucide-react'

type Props = {
  editor: Editor
}

const fonts = [
  { name: 'Inter', value: 'Inter' },
  { name: 'Cambria', value: 'Cambria' },
  { name: 'Monospace', value: 'Monospace' },
  { name: 'Cursive', value: 'Cursive' },
  { name: 'Exo 2', value: 'Exo 2' },
  { name: 'Times', value: 'Times New Roman' },
]

function FontToggle({ editor }: Props) {
  const [currentFont, setCurrentFont] = React.useState('Inter')

  React.useEffect(() => {
    if (!editor) return

    const updateFont = () => {
      const font = editor.getAttributes('textStyle').fontFamily
      setCurrentFont(font || 'Inter')
    }

    editor.on('selectionUpdate', updateFont)

    return () => {
      editor.off('selectionUpdate', updateFont)
    }
  }, [editor])

  return (
    <div className="flex flex-col font-satoshi max-w-[20rem] gap-2 px-1 text-slate-600">
      <SelectProvider value={currentFont} setValue={setCurrentFont}>
        <Select className="flex px-2 hover:bg-slate-100 bg-slate-50 border border-slate-100 dark:hover:bg-slate-800 justify-between w-[10rem] py-1 tracking-tighter text-md items-center gap-2 rounded-md cursor-pointer">
          <div className='flex justify-between w-full'>
            <span style={{ font: currentFont }}>{currentFont}</span>
          <ChevronDown size={22} strokeWidth={1} />
          </div>
        </Select>
        <SelectPopover gutter={1} sameWidth className='z-[9999]'>
            {fonts.map((item) => (
              <SelectItem
                key={item.value}
                value={item.value} // ✅ match state
                className="flex justify-items-start text-sm border mt-1 border-slate-100 rounded-md bg-white cursor-pointer px-3 py-1 hover:bg-slate-100 dark:hover:bg-slate-800"
                onClick={() =>
                  editor.chain().focus().setFontFamily(item.value).run()
                }
                style={{ fontFamily: item.value }} // 👀 preview font in menu
              >
                {item.name}
              </SelectItem>
            ))}
        </SelectPopover>
      </SelectProvider>

    </div>
  )
}

export default FontToggle

