import { LogOut, Settings, User, UserRound } from 'lucide-react'
import CathayLogo from '../../assets/CathayLogo.jpg'

const Index = () => {
  return (
    <nav className='fixed top-0 left-0 z-[100] w-full h-20 bg-white shadow-lg'>
      <div className='w-20 h-20 rounded-full bg-white flex items-center justify-center ml-10 p-2'>
        <img
          src={CathayLogo}
          alt='Cathay Logo'
          className='w-full h-full object-contain'
        />
      </div>
    </nav>
  )
}

export default Index
