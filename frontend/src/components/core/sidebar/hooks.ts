import { useSidebarContext } from '../../../context/SidebarContext'
import { logoutUser } from '../../../api/authSlice'
import { useNavigate, useLocation } from 'react-router-dom'
import { useDashboardAccessQuery } from '../../../api/dashboardSlice'
import { useAppDispatch } from '../../../store'

export const useHooks = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const location = useLocation()

  const { data } = useDashboardAccessQuery()

  const { collapsed, toggleCollapsed, mobileOpen, toggleMobile, closeMobile } =
    useSidebarContext()

  // Get active page from current URL
  const active = location.pathname

  // Logout
  const handleLogout = async () => {
    await dispatch(logoutUser())
    navigate('/login')
  }

  // Sidebar button styling
  const navBtn = (url: string) =>
    `flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer
    ${
      active === url || active.startsWith(`${url}/`)
        ? 'bg-[#0f8c31] text-white'
        : 'text-[#4d8c6f] hover:bg-[#b2d8b2] hover:text-[#004d4d]'
    }
    ${collapsed ? 'justify-center' : ''}`

  // Sidebar icon styling
  const navIcon = (url: string) =>
    active === url || active.startsWith(`${url}/`)
      ? 'text-white'
      : 'text-[#4d8c6f]'

  // Navigate to menu
  const onMenuChange = (url: string) => {
    navigate(url)
    closeMobile()
  }

  return {
    active,
    collapsed,
    toggleCollapsed,
    mobileOpen,
    toggleMobile,
    closeMobile,
    navBtn,
    navIcon,
    handleLogout,
    dashboardAccess: data,
    onMenuChange,
  }
}
