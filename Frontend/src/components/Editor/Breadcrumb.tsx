import { useState } from 'react'
import { Home, ChevronRight, Save } from 'lucide-react'
import { HouseIcon } from '@phosphor-icons/react/dist/ssr';
import { NavLink } from 'react-router';

type Props = {}

const size = "16";

function Breadcrumb({ }: Props) {
    const [Docname, setDocname] = useState('Unititled')
    return (
        <div className="flex p-1 bg-slate-50 ">
            <div className='flex flex-row shadow-slate-100 shadow-2xs p-2 w-full border rounded-xl text-slate-700 bg-white border-slate-200 py-3 justify-between items-center'>
                <div className="flex px-1 gap-2 items-center">
                    <NavLink to={'/'}><HouseIcon strokeWidth={1.5} className='text-slate-500 cursor-pointer' size={20} /></NavLink>
                    <ChevronRight strokeWidth={1.5} className='text-slate-500' size={20} />
                    <NavLink to={'/workspace'}><span >Workspace</span></NavLink>
                    <div className="relative w-fit border border-slate-200 rounded-md px-1">
                        <input
                            className="outline-none"
                            value={Docname}
                            onChange={(e) => setDocname(e.target.value)}
                        />
                        <span
                            aria-hidden="true"
                            className="invisible absolute top-0 left-0 px-1 whitespace-nowrap"
                        >
                            {Docname}
                        </span>
                    </div>

                </div>
                <div className="flex px-1">
                    <div className="flex gap-1">
                        {/* <Save size={20}/> */}
                        <button className='flex items-center gap-1 text-white px-3 py-1 rounded-lg bg-slate-800 cursor-pointer'>Save</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Breadcrumb