import { UserPen, User, KeyRound } from 'lucide-react'
import { useHooks } from './hooks'
import SingleSignOnImg from '../../assets/main-ToskYzJH.png'

const ChangeDetails = () => {
  const {
    fname,
    setFname,
    newPassword,
    setNewPassword,
    isLoading,
    handleSubmit,
  } = useHooks()
  return (
    <div className='p-4'>
      <div className='max-w-xs mb-10'>
        <img
          src={SingleSignOnImg}
          alt='Single Sign On'
          className='w-full object-contain'
        />
      </div>
      <div className='flex items-center justify-center  rounded-md'>
        <div className='w-full max-w-md bg-white rounded-2xl shadow-xl overflow-visible'>
          <div className='bg-gradient-to-br from-green-700 to-emerald-500 px-8 py-8 flex flex-col items-center gap-3'>
            <div className='bg-white/20 p-3 rounded-full'>
              <UserPen size={28} className='text-white' />
            </div>
            <h2 className='text-white text-xl font-bold'>Change Details</h2>
            <p className='text-green-100 text-sm text-center leading-relaxed'>
              Update your display name or password
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className='px-8 py-8 flex flex-col gap-6'
          >
            <div className='flex flex-col gap-1.5'>
              <label className='text-xs font-semibold text-gray-500 uppercase tracking-wide'>
                Full Name
              </label>
              <div className='relative'>
                <span className='absolute inset-y-0 left-3 flex items-center text-gray-400'>
                  <User size={16} />
                </span>
                <input
                  type='text'
                  placeholder='Enter your full name'
                  value={fname}
                  required
                  onChange={(e) => setFname(e.target.value)}
                  className='w-full border border-gray-200 rounded-xl pl-9 pr-4 py-3 text-sm text-gray-700 bg-gray-50 outline-none focus:ring-2 focus:ring-green-400 focus:bg-white focus:border-green-400 transition'
                />
              </div>
            </div>

            <div className='flex flex-col gap-1.5'>
              <label className='text-xs font-semibold text-gray-500 uppercase tracking-wide'>
                New Password
              </label>
              <div className='relative'>
                <span className='absolute inset-y-0 left-3 flex items-center text-gray-400'>
                  <KeyRound size={16} />
                </span>
                <input
                  type='password'
                  placeholder='Enter new password'
                  value={newPassword}
                  required
                  onChange={(e) => setNewPassword(e.target.value)}
                  className='w-full border border-gray-200 rounded-xl pl-9 pr-4 py-3 text-sm text-gray-700 bg-gray-50 outline-none focus:ring-2 focus:ring-green-400 focus:bg-white focus:border-green-400 transition'
                />
              </div>
            </div>

            <button
              type='submit'
              disabled={isLoading}
              className='w-full bg-green-700 hover:bg-green-800 disabled:opacity-60 text-white font-semibold py-2.5 rounded-lg transition-colors cursor-pointer mt-1'
            >
              {isLoading ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default ChangeDetails
