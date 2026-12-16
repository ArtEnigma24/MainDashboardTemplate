import { cardsValues } from "./Constant"
import SingleSignOnImg from "../../assets/main-ToskYzJH.png"
import { Bell, X } from "lucide-react"
import { useCardModal } from "./Hooks"
import { Dialog, DialogContent, DialogTitle, IconButton } from "@mui/material"

const Index = () => {
  const { open, selected, handleOpen, handleClose } = useCardModal();
  return (
    <div className="p-4">
      <div className="max-w-xs mb-8">
        <img src={SingleSignOnImg} alt="Single Sign On" className="w-full object-contain" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {cardsValues.map((item, index) => (
          <div key={index}  className="rounded-md group relative flex flex-col bg-white shadow-md border border-gray-100 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            {item.PendingNotif > 0 && (
              <div className="absolute -top-3 -right-3 z-10">
                <div className="relative w-9 h-9" onClick={() => handleOpen(item)}>             
                  <span className="text-[15px] absolute top-[-1px] right-[-1px] min-w-[30px] h-[30px] px-1 bg-blue-700 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-sm">
                    {item.PendingNotif}
                  </span>
                </div>
              </div>
            )}
            <div className="h-44 w-full overflow-hidden bg-gray-50 flex items-center justify-center">
              <img src={item.Src}  alt={item.Title}  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
            </div>

            {/* Footer */}
            <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between">
              <h5 className="text-sm font-semibold text-gray-700 uppercase tracking-wide truncate">
                {item.Title}
              </h5>
              {item.PendingNotif > 0 && (
                <span className="ml-2 shrink-0 inline-flex items-center justify-center w-5 h-5 rounded-full bg-red-100 text-red-600 text-xs font-bold">
                  {item.PendingNotif}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="lg">
        <DialogTitle className="flex items-center justify-between pr-2">
          <span className="font-semibold text-gray-800">{selected?.Title}</span>
          <IconButton onClick={handleClose} size="small">
            <X size={18} />
          </IconButton>
        </DialogTitle>  
      </Dialog>
      <DialogContent/>
    </div>
  )
}

export default Index
