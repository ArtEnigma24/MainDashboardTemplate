import { SearchX } from 'lucide-react'

export const NotFoundPage = () => (
  <div className='relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#042c24] via-[#064034] to-[#1e7a66] px-6'>
    <div className='absolute -left-32 -top-32 h-96 w-96 rounded-full border border-white/10' />
    <div className='absolute -bottom-40 -right-20 h-[500px] w-[500px] rounded-full border border-white/10' />
    <div className='absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/5' />
    <div className='relative z-10 mx-auto flex w-full max-w-xl flex-col items-center text-center'>
      <div className='mb-8 flex h-20 w-20 items-center justify-center rounded-3xl border border-white/20 bg-white/10 shadow-2xl backdrop-blur-md'>
        <SearchX size={38} className='text-emerald-100' />
      </div>
      <h1 className='select-none text-[120px] font-black leading-none tracking-tighter text-white drop-shadow-lg sm:text-[160px]'>
        404
      </h1>
      <div className='mt-4 h-1 w-20 rounded-full bg-emerald-300' />
      <h2 className='mt-8 text-2xl font-bold tracking-wide text-white sm:text-3xl'>
        Page Not Found
      </h2>
      <p className='mt-16 text-xs tracking-widest text-emerald-100/40'>
        CATHAY LAND &nbsp;•&nbsp; SYSTEM NAVIGATION
      </p>
    </div>
  </div>
)
