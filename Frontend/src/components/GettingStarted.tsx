import { FileIcon, FileTextIcon, PlusIcon, TreePalmIcon } from '@phosphor-icons/react'
import { Link } from 'react-router'

type Props = {}

const Recents = [
    {
        id: 1,
        title: "PresentationSlides.docs",
        lastModified: "Last modified 3h ago",
        icon: <FileTextIcon weight='fill' color='#4287f5' />
    },
    {
        id: 2,
        title: "Docverse.docs",
        lastModified: "Last modified 2h ago",
        icon: <FileTextIcon weight='fill' color='#4287f5' />

    },
    {
        id: 3,
        title: "Resume.docs",
        lastModified: "Last modified 1h ago",
        icon: <FileTextIcon weight='fill' color='#4287f5' />

    },
]

function GettingStarted({ }: Props) {

    return (
        <div className="flex min-h-screen">
            <div className="col py-4 mx-8">
                <div className="py-2">
                    <h5 className='text-gray-500 text-md'>Get Started</h5>
                </div>
                <div className="col py-2 my-2">
                    <h1 className='text-2xl font-semibold'>Docverse</h1>
                    <h5 className='mt-1 text-md text-gray-600 '>Docverse - A simple document management, making it easier to locate, collaborate on, & access files efficiently.</h5>
                </div>
                <div className="flex gap-4  text-gray-800">

                    {/* Document Card */}
                    <div className="flex bg-gray-100 border border-gray-300 hover:bg-gray-50 transition duration-300 rounded-2xl shadow-xs">
                        <div className="p-4 w-2xs cursor-pointer">
                            <Link to={'/editor'}>
                            <FileIcon className='mb-8' size={22} weight="fill" />
                            <h2 className='text-xl font-medium'>Document</h2>
                            <div className='flex align-middle items-center gap-1 text-gray-400 text-sm font-normal' color='#4287f5'>
                                <PlusIcon className='items-center' size={12} />
                                <h5 className='text-xs'>New Document</h5>
                            </div>
                            </Link>
                        </div>
                    </div>
                    {/* Workspace Card */}
                    <div className="flex bg-gray-100 border border-gray-300 hover:bg-gray-50 transition duration-300 rounded-2xl shadow-xs hover:shadow-2xl shadow-gray-50">
                        <div className="p-4 w-2xs cursor-pointer">
                            <TreePalmIcon className='mb-8' size={22} weight='fill' />
                            <h2 className='text-xl font-medium'>Workspace</h2>
                            <div className='flex align-middle items-center gap-1 text-gray-400 text-sm font-normal' color='#4287f5'>
                                <PlusIcon className='items-center' size={12} />
                                <h5 className='text-xs'>New Workspace</h5>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recents */}
                <div id='recent_files' className="">
                    <div className="mt-4 py-2">
                        <h5 className='text-gray-700 text-md'>Recents</h5>
                    </div>

                    {/* List of recent files */}
                    {Recents.map((item) => (
                        <div className="flex justify-between items-center  py-2 hover:border-gray-50 transition duration-300 hover:bg-gray-100 rounded-md cursor-pointer -px-2" key={item.id}>
                              <div className="flex items-center gap-1">{item.icon}
                            <p className='text-sm font-medium'>{item.title}</p>
                            </div>
                            <p className='text-sm font-normal text-gray-600'>{item.lastModified}</p>
                        </div>
                    ))}
                </div>
                {/* Workspaces */}
                <div id='recent_files' className="">
                    <div className="mt-4 py-2">
                        <h5 className='text-gray-700 text-md'>Workspaces</h5>
                    </div>
                    {/* List of recent files */}
                    <div className="flex justify-between items-center py-2">
                        <div className="flex items-center gap-1">
                            <FileTextIcon weight='fill' color='#4287f5' />
                            <p className='text-sm font-medium'>TreeDocs</p>
                            <p className='text-xs font-normal text-gray-600'>Personal</p></div>
                        <p className='text-sm font-normal text-gray-600'>Last modified 1h ago</p>
                    </div>
                    <div className="flex justify-between items-center py-2">
                        <div className="flex items-center gap-1"><FileTextIcon weight='fill' color='#4287f5' />
                            <p className='text-sm font-medium'>Docverse.docs</p>
                            <p className='text-xs font-normal text-gray-600'>Team</p>
                        </div>
                        <p className='text-sm font-normal text-gray-600'>Last modified 3h ago</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default GettingStarted


//  bg-gray-50 border border-gray-200 p-1 rounded-xl