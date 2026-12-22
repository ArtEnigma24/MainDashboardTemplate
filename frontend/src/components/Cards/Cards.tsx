import { Dialog, DialogContent, DialogTitle, IconButton } from '@mui/material'
import { Bell, ExternalLink, X } from 'lucide-react'
import SingleSignOnImg from '../../assets/main-ToskYzJH.png'
import { cardsValues } from './constant'
import { useCardModal } from './hooks'

export const Cards = () => {
  const { open, selected, handleOpen, handleClose } = useCardModal()
  return (
    <div className='flex w-full min-w-0 flex-1 flex-col p-4'>
      <div className='max-w-xs mb-10'>
        <img
          src={SingleSignOnImg}
          alt='Single Sign On'
          className='w-full object-contain'
        />
      </div>
      <div className='grid w-full min-w-full grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6'>
        {cardsValues.map((item, index) => (
          <div
            key={index}
            className='group relative flex w-full min-w-0 flex-col
          bg-white rounded-2xl shadow-md border border-gray-100 cursor-pointer
          transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl'
          >
            {item.PendingNotif > 0 && (
              <div className='absolute -top-2 -right-2 z-10'>
                <button
                  onClick={() => handleOpen(item)}
                  className='relative flex items-end justify-end w-11 h-11 cursor-pointer'
                >
                  <Bell
                    size={40}
                    className='text-yellow-400 drop-shadow-md'
                    fill='currentColor'
                    strokeWidth={1}
                  />
                  <span className='absolute -top-1 -right-1 min-w-[20px] h-5 px-1 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow'>
                    {item.PendingNotif}
                  </span>
                </button>
              </div>
            )}
            {/* Image */}
            <div className='h-48 w-full overflow-hidden rounded-t-2xl bg-gray-50'>
              <img
                src={item.Src}
                alt={item.Title}
                className='h-full w-full object-cover 
                  transition-transform
                  duration-500 group-hover:scale-105'
              />
            </div>

            {/* Footer */}
            <div className='px-4 py-3 flex items-center justify-between border-t border-gray-100 rounded-b-2xl bg-white'>
              <h5 className='text-sm font-semibold text-gray-700 uppercase tracking-wide truncate'>
                {item.Title}
              </h5>
              <ExternalLink
                size={15}
                className='shrink-0 ml-2 text-gray-300 group-hover:text-green-600 transition-colors duration-200'
              />
            </div>
          </div>
        ))}
      </div>

      {/* Dialog */}
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth='sm'>
        <DialogTitle className='flex items-center justify-between pr-2 border-b border-gray-100'>
          <div className='flex items-center gap-2'>
            {(selected?.PendingNotif ?? 0) > 0 && (
              <Bell
                size={18}
                className='text-yellow-400'
                fill='currentColor'
                strokeWidth={1}
              />
            )}
            <span className='font-semibold text-gray-800'>
              {selected?.Title}
            </span>
          </div>
          <IconButton onClick={handleClose} size='small'>
            <X size={18} />
          </IconButton>
        </DialogTitle>
        <DialogContent className='p-0'>
          {selected?.Src && (
            <img
              src={selected.Src}
              alt={selected.Title}
              className='w-full object-cover'
            />
          )}
          {(selected?.PendingNotif ?? 0) > 0 && (
            <div className='flex items-center gap-2 px-4 py-3 bg-red-50 border-t border-red-100'>
              <span className='w-2 h-2 rounded-full bg-red-500 shrink-0' />
              <p className='text-sm text-red-600 font-medium'>
                {selected?.PendingNotif ?? 0} pending notification
                {(selected?.PendingNotif ?? 0) > 1 ? 's' : ''}
              </p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
