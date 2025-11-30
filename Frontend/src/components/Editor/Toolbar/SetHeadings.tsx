import { SelectProvider, SelectItem, SelectPopover, Select } from '@ariakit/react'
import { ChevronDown } from 'lucide-react'
import '../Editor.css'
import { useState } from 'react'
import { type Editor } from '@tiptap/core'
import { type Level } from '@tiptap/extension-heading'

type Props = {
    editor: Editor;
}

type HeadingType = {
    Name: string,
    tag: string,
    tolevel: {
        level: Level
    }
}

const Headings : HeadingType[] =  [
    {
        Name: "Heading 1",
        tag: "h1",
        tolevel: {
            level: 1
        }
    },
    {
        Name: "Heading 2",
        tag: "h2",
        tolevel: {
            level: 2
        }
    },
    {
        Name: "Heading 3",
        tag: "h3",
        tolevel: {
            level: 3
        }

    },
    {
        Name: "Heading 4",
        tag: "h4",
        tolevel: {
            level: 4
        }
    }
]

function SetHeadings({ editor }: Props) {
    const [heading, setHeading] = useState("Set Heading")
    return (
        <div>
            <div className="flex font-satoshi max-w-[8rem] gap-2 px-1 text-slate-600">
                <SelectProvider value={heading} setValue={setHeading}>
                    <Select className="flex px-1 hover:bg-gray-100 dark:hover:bg-gray-800 justify-between w-[10rem] py-1 tracking-tighter text-md items-center gap-2 rounded-md cursor-pointer">
                        <div className='flex justify-between w-full'>
                            {heading}
                            <ChevronDown size={22} strokeWidth={1} />
                        </div>
                    </Select>
                    <SelectPopover gutter={1} sameWidth className='z-[9999]'>
                        {Headings.map((item, idx) => (
                            <SelectItem
                                key={idx}
                                value={item.Name} // ✅ match state
                                className="flex justify-items-start text-sm border mt-1 border-gray-100 rounded-md shadow-3xs shadow-gray-200 bg-white cursor-pointer px-3 py-1 hover:bg-gray-100 dark:hover:bg-gray-800"
                                onClick={() =>
                                    editor.chain().setHeading(item.tolevel).run()
                                }>
                                {item.Name}
                            </SelectItem>
                        ))}
                    </SelectPopover>
                </SelectProvider>
            </div>
        </div>
    )
}

export default SetHeadings