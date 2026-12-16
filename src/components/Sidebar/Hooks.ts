import { useState } from 'react'
import { useSidebarContext } from './Context'

export const useSidebar = () => {
  const [active, setActive] = useState('Dashboard')
  const { collapsed, toggleCollapsed } = useSidebarContext()

  const navBtn = (label: string) =>
    `flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-bold transition-colors cursor-pointer ${active === label ? 'bg-blue-50 text-blue-600' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'} ${collapsed ? 'justify-center' : ''}`

  const navIcon = (label: string) => active === label ? 'text-blue-600' : 'text-gray-400'

  return { setActive, collapsed, toggleCollapsed, navBtn, navIcon }
}
