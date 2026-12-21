import { Footer } from '../../components/core/Footer'

export const ProtectedLayout = ({ children }: any) => (
  <div className='mobile-layout flex h-screen flex-col overflow-hidden'>
    <main className='min-h-0 flex-1 overflow-hidden'>{children}</main>
    <Footer />
  </div>
)
