// import { lazy } from 'react'
// import { BoxIcon, File, LayoutDashboard, Send } from 'lucide-react'
// import { APP_ENVIRONMENT } from '../api/config'
// import Cookies from 'js-cookie'
import type { RouteInterface } from '../interfaces/RouteInterface'
import type { User } from '../models/User'
import { Cards } from '../components/Cards/Cards'
import Login from '../components/login'
import { LayoutDashboard, Lock } from 'lucide-react'
import { lazy } from 'react'

const ResetPasswordPage = lazy(() =>
  import('../pages/ResetPasswordPage').then((m) => ({
    default: m.ResetPasswordPage,
  })),
)
const AppListPage = lazy(() =>
  import('../pages/AppListPage').then((m) => ({ default: m.AppListPage })),
)

export const AuthRouteList: RouteInterface[] = [
  {
    name: 'Login',
    page: Login,
    url: '/login',
    display: true,
    enabled: true,
  },
]
export const ProtectedRouteList = (user: User | null): RouteInterface[] => [
  {
    name: 'Dashboard',
    page: AppListPage,
    url: '/dashboard',
    enabled: true,
    icon: LayoutDashboard,
    display: true,
  },
  {
    name: 'Dashboard',
    page: ResetPasswordPage,
    url: '/reset-password',
    enabled: true,
    icon: Lock,
    display: true,
  },
]
