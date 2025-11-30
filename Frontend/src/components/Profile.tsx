import { Avatar } from './Avatar'
import { CloudArrowUpIcon } from '@phosphor-icons/react/dist/ssr'
import InputComponent from './PasswordInput'
import { ChevronLeft, Edit2 } from 'lucide-react'
import { Link } from 'react-router'

type Props = {}

function Profile({ }: Props) {
  return (
    <section className='flex flex-row items-start mx-0'>
      <div className="flex mt-4 mx-4">
        <Link to={'/'}>         
        <button className='flex font-normal border border-gray-200 text-shadow-2xs transition duration-300 hover:shadow-sm hover:shadow-gray-100 hover:border-gray-300 px-2 py-1 rounded-lg cursor-pointer hover:text-gray-700 text-gray-600 items-center gap-0.5'><ChevronLeft/>Home</button>
        </Link>
      </div>
      <section className="flex flex-col max-w-4xl w-full border rounded-xl border-gray-200 text-gray-900 p-4 gap-2 my-4 ">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between w-full border-b-1 border-gray-200 py-2">
          <div>
            <h2 className="text-xl font-bold">Profile</h2>
            <p className="text-sm text-gray-600">Settings for your personal profile</p>
          </div>
          {/* Buttons */}
          <div className="flex flex-wrap gap-2 py-2">
            <button className="px-4 py-2 border border-gray-200 text-shadow-2xs rounded-md text-sm cursor-pointer">
              Cancel
            </button>
            <button className="px-4 py-2 border border-gray-200 text-shadow-2xs hover:bg-primary-border bg-primary rounded-md text-sm text-white cursor-pointer">
              Save Changes
            </button>
          </div>
        </div>

        {/* Avatar Section */}
        <div className="flex flex-wrap items-center gap-4 justify-between py-2">
          <Avatar
            size="md"
            src="https://www.untitledui.com/images/avatars/olivia-rhye?fm=webp&q=80"
            alt="Mona Lisa"
            title="Mona Lisa"
            subtitle="Monalisa@gmail.com"
          />
          <label
            htmlFor="avatar"
            className="flex items-center gap-2 px-3 py-2 border border-gray-200 bg-white shadow-sm rounded-md text-sm cursor-pointer hover:bg-gray-50"
          >
            <CloudArrowUpIcon size={18} />
            Upload Photo
          </label>
          <input id="avatar" type="file" className="hidden" />
        </div>
        {/*Name, Email, Password */}
        <div className="flex flex-wrap items-center gap-4 py-2 justify-between">
          <InputComponent
            className='w-full'
            required={false}
            label='Full Name'
            value={"Mona Lisa"}
          />
          <InputComponent
            className='w-full'
            required={false}
            label='Email'
            value={"Monalisa@gmail.com"}
          />
          <div className="w-full flex-col">
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <div className="flex flex-wrap items-center gap-2 ">
              <input
                type="password"
                value="••••••••"
                className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm"
                readOnly
              />
              <button className="flex items-center gap-1 cursor-pointer rounded-md text-white bg-primary px-3 border border-gray-100">
                <Edit2 size={16} />
                <span className='py-2'>Change Password</span>
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col mt-auto px-4 border border-gray-200 rounded-xl h-full bg-gray-50 py-2">
          <div className='border-b-1 border-gray-200 pb-2'>
            <h2 className="text-xl text-red-600 font-bold">Danger Zone</h2>
            <p className="text-sm text-gray-600">Delete User Account</p>
          </div>
          {/* Buttons */}
          <div className="flex flex-wrap gap-2 mt-auto py-2">
            <p className="flex text-sm text-gray-600">By deleting your account you will lose all your data and access to any workspaces that you are associated with.</p>
            <button className="px-4 py-2 mt-2 bg-white border border-gray-300 text-shadow-2xs rounded-md text-sm shadow-2xs cursor-pointer">
              Request account deletion
            </button>
          </div>
        </div>
      </section>
    </section>
  )
}

export default Profile
