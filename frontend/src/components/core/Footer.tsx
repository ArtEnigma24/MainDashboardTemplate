export const Footer = () => (
  <footer className='border-t border-emerald-100 bg-white/95 shadow-sm backdrop-blur-xl'>
    <div className='flex max-w-7xl flex-col gap-3 px-6 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8'>
      <div className='flex items-center gap-2'>
        <div className='h-1.5 w-1.5 rounded-full bg-emerald-700' />
        <p className='text-[11px] font-medium text-gray-500 sm:text-xs'>
          © {new Date().getFullYear()} CathayLand Inc.
        </p>
      </div>
    </div>
  </footer>
)
