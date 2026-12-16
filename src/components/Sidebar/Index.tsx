
import {
  Home,
  Users,
  ShoppingCart,
  Box,
  BarChart2,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { useSidebar } from './Hooks'
import CathayLogo from "../../assets/CathayLogo.jpg";
const Index = () => {
  const {setActive, collapsed, toggleCollapsed, navBtn, navIcon } = useSidebar()
  return (
    <aside className={`fixed top-0 left-0 z-50 h-screen bg-white shadow-lg flex flex-col transition-all duration-200 ease-in-out ${collapsed ? 'w-16' : 'w-64'}`}> 
      <div className='flex items-center justify-between px-4 py-4 border-b border-gray-100 '>
        {!collapsed && (
          <div className='flex items-center gap-2 text-white'>
            <div>
                <img src={CathayLogo} alt="logo" />
            </div>
            <span className='text-base font-bold text-gray-800 whitespace-nowrap text-dark'>Welcome Art Lois!</span>
          </div>
        )}
        <button onClick={toggleCollapsed} className={`p-1 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer ${collapsed ? 'mx-auto' : ''}`}>
          {collapsed ? <ChevronRight size={18} />   : <ChevronLeft size={18} />}
        </button>
      </div>
      {/* Main nav */}
      <nav className='flex-1 px-2 py-4 flex flex-col gap-1'>

        <button onClick={() => setActive('Dashboard')} title={collapsed ? 'Dashboard' : undefined} className={navBtn('Dashboard')}>
          <span className={navIcon('Dashboard')}><Home size={20} /></span>
          {!collapsed && <span>Dashboard</span>}
        </button>

        <button onClick={() => setActive('Users')} title={collapsed ? 'Users' : undefined} className={navBtn('Users')}>
          <span className={navIcon('Users')}><Users size={20} /></span>
          {!collapsed && <span>Users</span>}
        </button>

        <button onClick={() => setActive('Orders')} title={collapsed ? 'Orders' : undefined} className={navBtn('Orders')}>
          <span className={navIcon('Orders')}><ShoppingCart size={20} /></span>
          {!collapsed && <span>Orders</span>}
        </button>

        <button onClick={() => setActive('Products')} title={collapsed ? 'Products' : undefined} className={navBtn('Products')}>
          <span className={navIcon('Products')}><Box size={20} /></span>
          {!collapsed && <span>Products</span>}
        </button>

        <button onClick={() => setActive('Reports')} title={collapsed ? 'Reports' : undefined} className={navBtn('Reports')}>
          <span className={navIcon('Reports')}><BarChart2 size={20} /></span>
          {!collapsed && <span>Reports</span>}
        </button>

      </nav>
      {/* Bottom nav */}
      <div className='px-2'>
        <hr className='border-gray-100 mb-3' />

        <button className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer text-gray-500 hover:bg-gray-100 hover:text-gray-700 ${collapsed ? 'justify-center' : ''}`}>
          <Settings size={20} />
          {!collapsed && <span>Settings</span>}
        </button>

        <button className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer text-red-500 hover:bg-red-50 ${collapsed ? 'justify-center' : ''}`}>
          <LogOut size={20} />
          {!collapsed && <span>Logout</span>}
        </button>

      </div>
    </aside>
  )
}

export default Index
