import { useSidebarContext } from './context'
import { logoutUser } from '../../api/authSlice'
import { useNavigate } from 'react-router-dom'
import { useDashboardAccessQuery } from '../../api/dashboardSlice'
import { useAppDispatch } from '../app/hooks'

export const useSidebar = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const {data} = useDashboardAccessQuery();
  const { collapsed, toggleCollapsed, mobileOpen, toggleMobile, closeMobile, active, setActive } = useSidebarContext()
  const handleLogout = async() => {
     await dispatch(logoutUser())
     navigate("/login");
  }
  const navBtn = (label: string) =>
    `flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer
    ${active === label
      ? 'bg-[#0f8c31] text-white'
      : 'text-[#4d8c6f] hover:bg-[#b2d8b2] hover:text-[#004d4d]'}
    ${collapsed ? 'justify-center' : ''}`

  const navIcon = (label: string) =>
    active === label ? 'text-white' : 'text-[#4d8c6f]'
    return { active, setActive, collapsed, toggleCollapsed, mobileOpen, toggleMobile, closeMobile, navBtn, navIcon, handleLogout, dashboardAccess: data }
}
