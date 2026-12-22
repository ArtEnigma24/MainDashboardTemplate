import { Home, KeyRound, LogOut, Settings, ChevronLeft, ChevronRight, UserPen, UserPlus } from 'lucide-react'
import { useSidebar } from './hooks'
import { useAuth } from '../Auth/useAuth'
import CathayLogo from '../../assets/CathayLogo.jpg'

export const Sidebar = () => {
  const { setActive, collapsed, toggleCollapsed, navBtn, navIcon, handleLogout, dashboardAccess } = useSidebar()
  const { usersCred } = useAuth()

  
  return (
    <aside
      className={`fixed top-0 left-0 z-50 h-dvh flex flex-col transition-all duration-200 ease-in-out shadow-xl
        bg-gradient-to-b from-[#e8f5e9] to-[#d6eeda]
        ${collapsed ? 'w-20' : 'w-64'}`}
    >
    
      <div className={`flex items-center border-b border-[#b2d8b2] px-3 py-3 ${collapsed ? 'justify-center' : 'justify-between'}`}>
        {!collapsed && (
          <div className="flex items-center gap-2 min-w-0">
            <img src={CathayLogo} alt="Cathayland" className="w-8 h-8 rounded object-cover shrink-0" />
            <span className="text-[#004d4d] font-bold text-sm tracking-wide">
              Single Sign-on
            </span>
          </div>
        )}

        {collapsed && (
          <img src={CathayLogo} alt="Cathayland" className="w-9 h-9 rounded object-cover" />
        )}

        {!collapsed && (
          <button
            onClick={toggleCollapsed}
            className="p-1.5 rounded-md text-[#4d8c6f] hover:text-[#004d4d] hover:bg-[#b2d8b2] transition-colors cursor-pointer shrink-0"
            title="Collapse"
          >
            <ChevronLeft size={16} />
          </button>
        )}
      </div>

  
      {collapsed && (
        <button
          onClick={toggleCollapsed}
          className="mx-auto mt-2 p-1.5 rounded-md text-[#4d8c6f] hover:text-[#004d4d] hover:bg-[#b2d8b2] transition-colors cursor-pointer"
          title="Expand"
        >
          <ChevronRight size={16} />
        </button>
      )}

      {/* User identity */}
      <div className={`flex items-center gap-3 px-3 py-3 mx-2 mt-3 rounded-xl bg-[#004d4d]/10 ${collapsed ? 'justify-center' : ''}`}>
     
        {!collapsed && (
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#004d4d] truncate leading-tight">
              {usersCred?.employeeName ?? '—'}
            </p>
            <p className="text-xs text-[#4d8c6f] truncate">{usersCred?.storedEmpID ?? ''}</p>
          </div>
        )}
      </div>

    
      {!collapsed && (
        <p className="px-4 pt-5 pb-1 text-xs font-semibold uppercase tracking-widest text-[#4d8c6f]/70">
          Menu
        </p>
      )}

  
      <nav className="flex-1 px-2 py-2 flex flex-col gap-1 overflow-y-auto">
        <button
          onClick={() => setActive('Dashboard')}
          title={collapsed ? 'Dashboard' : undefined}
          className={navBtn('Dashboard')}
        >
          <span className={navIcon('Dashboard')}>
            <Home size={19} />
          </span>
          {!collapsed && <span>Dashboard</span>}
        </button>

        {dashboardAccess?.canResetPassword && (
          <button
            onClick={() => setActive('ResetPassword')}
            title={collapsed ? 'Reset Password' : undefined}
            className={navBtn('ResetPassword')}
          >
            <span className={navIcon('ResetPassword')}>
              <KeyRound size={19} />
            </span>
            {!collapsed && <span>Reset Password</span>}
          </button>
        )}
      {dashboardAccess?.canResetPassword && (
      <button
          onClick={() => setActive('ChangeDetails')}
          title={collapsed ? 'Change Details' : undefined}
          className={navBtn('ChangeDetails')}
        >
        <span className={navIcon('ChangeDetails')}>
          <UserPen size={19} />
        </span>
        {!collapsed && <span>Change Details</span>}
      </button>
      )}

      {dashboardAccess?.canRegister && (
        <button
          onClick={() => setActive('Register')}
          title={collapsed ? 'Register' : undefined}
          className={navBtn('Register')}
        >
          <span className={navIcon('Register')}>
            <UserPlus size={19} />
          </span>
          {!collapsed && <span>Register</span>}
        </button>
      )}
      </nav>

   
      <div className="px-2 pb-4">
        <div className="border-t border-[#b2d8b2] pt-2 flex flex-col gap-1">
          <button
            className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer
              text-[#4d8c6f] hover:bg-[#b2d8b2] hover:text-[#004d4d] ${collapsed ? 'justify-center' : ''}`}
            title={collapsed ? 'Settings' : undefined}
          >
            <Settings size={19} />
            {!collapsed && <span>Settings</span>}
          </button>

          <button
            onClick={handleLogout}
            className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer
              text-red-500 hover:bg-red-100 hover:text-red-600 ${collapsed ? 'justify-center' : ''}`}
            title={collapsed ? 'Logout' : undefined}
          >
            <LogOut size={19} />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </div>
    </aside>
  )
}
