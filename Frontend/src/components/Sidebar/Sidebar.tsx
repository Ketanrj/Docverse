import { NavLink, type NavLinkRenderProps } from 'react-router';
import UserProfileDropdown from './UserProfileDropdown'
import { Folder, GlobeIcon, HelpCircleIcon, Home, PlusCircleIcon } from 'lucide-react'


type Props = {}

const MenuItems1 = [
    { icon: <Home size={18} />, name: "Home", nav: '/' },
    { icon: <PlusCircleIcon size={18} />, name: "New Document", nav: 'editor' },
    { icon: <Folder size={18} />, name: "Workspace", nav: 'workspace' },
];

const MenuItems2 = [
    { icon: <GlobeIcon size={18} />, name: "Community" },
    { icon: <HelpCircleIcon size={18} />, name: "Get Help" },
]

function Sidebar({ }: Props) {

    return (
        <div className="w-[240px] h-full border border-slate-200 text-slate-600 flex flex-col">
            <div className="p-2 flex flex-col h-full">
                {/* Scrollable content area */}
                <div className="flex-1 overflow-y-hidden">
                    {/* Section 1 */}
                    <div className="border-b border-slate-300 py-2">
                        {MenuItems1.map((item) => (
                            <NavLink to={item?.nav!} key={item.name} className={({ isActive, isPending }: NavLinkRenderProps) => 
                                `flex items-center font-normal my-2 gap-2 text-sm w-full px-3 py-1.5 rounded-md cursor-pointer ${
                                    isActive ? "text-slate-100 bg-slate-800" : isPending ? "hover:bg-slate-200 transition duration-300" : ''
                                }`}>
                                {item.icon}<span className='mx-1'>{item.name}</span>
                            </NavLink>
                        ))}
                    </div>

                    {/* Section 2 */}
                    <div className="pt-2">
                        {MenuItems2.map((item) => (
                            <button key={item.name} className={`flex items-center my-2 gap-2 text-sm w-full px-3 py-1.5 rounded-md  cursor-pointer hover:bg-slate-200 transition duration-300'}`}>
                                {item.icon}<span className='mx-1'>{item.name}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Fixed logout at bottom */}
                <div className="border-t border-slate-200 flex-shrink-0">
                    <UserProfileDropdown />
                </div>
            </div>
        </div>
    )
}

export default Sidebar