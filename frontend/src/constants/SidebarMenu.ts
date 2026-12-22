import { Layout, Lock } from 'lucide-react'

export const sidebarMenu = [
  {
    name: 'Dashboard',
    url: '/dashboard',
    enabled: true,
    icon: Layout,
    display: true,
  },
  {
    name: 'Reset Password',
    url: '/reset-password',
    enabled: true,
    icon: Lock,
    display: true,
  },
]
