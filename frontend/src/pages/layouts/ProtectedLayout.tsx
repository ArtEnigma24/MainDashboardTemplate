import { Footer } from '../../components/core/Footer'
import { Sidebar } from '../../components/core/sidebar/index'
import {
  SidebarProvider,
} from '../../context/SidebarContext'


export const ProtectedLayout = ({
  children,
}: {
  children: React.ReactNode
}) => 
   (
    <SidebarProvider>
      <div className='flex h-screen overflow-hidden pl-[80px]'>
        <Sidebar />
        <div className='flex flex-col flex-1 min-w-0 min-h-0'>
          <main className='flex-1 overflow-y-auto'>{children}</main>

          <Footer />
        </div>
      </div>
    </SidebarProvider>
  )

