import { useState, useRef, useEffect } from 'react';
import { MoreVertical } from 'lucide-react';
import { UserIcon, SignOutIcon } from '@phosphor-icons/react';
import { Link } from 'react-router';

export default function UserProfileDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: any) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  type MenuItem = {
    icon?: React.ReactNode;
    label?: string;
    to?: string;
    divider?: boolean;
  };

  const menuItems: MenuItem[] = [
    { icon: <UserIcon weight='bold' size={16} />, label: 'Profile', to: "/profile" },
    { divider: true },
    { icon: <SignOutIcon weight='bold' size={16} />, label: 'Log out', to: "/" }
  ];

  return (
    <div className="flex-1 w-full">
      <div className="relative" ref={dropdownRef}>
        {/* User Profile Button */}
        <div
          onClick={() => setIsOpen(!isOpen)}
          className="flex justify-between w-full items-center gap-3 px-3 py-2 rounded-2xl hover:bg-white cursor-pointer border-slate-200"
        >
          <div className="w-8 h-8 rounded-full bg-slate-400 flex items-center justify-center">
            {/* <User className="w-5 h-5 text-white" /> */}
            <img className='w-full h-full rounded-full' src="https://www.untitledui.com/images/avatars/olivia-rhye?fm=webp&q=80" />
          </div>
          <div className="flex-1">
            <div className="text-sm font-medium text-slate-900">shadcn</div>
            <div className="text-xs text-slate-500">m@example.com</div>
          </div>
          <MoreVertical className="w-4 h-4 text-slate-400 group-hover:text-slate-600" />
        </div>

        {/* Dropdown Menu */}
        {isOpen && (
          <div className="absolute bottom-full p-2 left-0 right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-slate-200 py-1 z-50">
            {/* User Info Header */}
            <div className="px-2 py-1 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center">
                  <img className='w-full h-full rounded-full' src="https://www.untitledui.com/images/avatars/olivia-rhye?fm=webp&q=80" />
                </div>
                <div>
                  <div className="text-sm font-medium text-slate-900">Mona Lisa</div>
                  <div className="text-xs text-slate-500">m@example.com</div>
                </div>
              </div>
            </div>

            {/* Menu Items */}
            <div className="py-0">
              {menuItems.map((item, index) => {
                if (item.divider) {
                  return <div key={index} className="border-t border-slate-100" />;
                }

                return (
                  <div className="flex items-center">
                    <button className='flex w-full hover:bg-slate-100 items-center gap-1 my-1 rounded-md cursor-pointer py-1 hover:text-slate-700' key={index}>
                    <span className={`px-1  ${item.label?.includes('Log out') ? 'hover:text-red-500' : ''}`}>{item.icon}</span>
                    <Link to={item.to || ''}>
                      <span className={`flex-1 text-sm text-left ${item.label?.includes('Log out') ? 'hover:text-red-500' : ''}`}>{item.label}</span>
                    </Link>
                  </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}