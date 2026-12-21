// import { lazy } from 'react'
// import { BoxIcon, File, LayoutDashboard, Send } from 'lucide-react'
// import { APP_ENVIRONMENT } from '../api/config'
// import Cookies from 'js-cookie'
import type { RouteInterface } from '../interfaces/RouteInterface'
import type { User } from '../models/User'

// const LoginPage = lazy(() =>
//   import('../pages/LoginPage').then((m) => ({ default: m.LoginPage })),
// )

export const AuthRouteList: RouteInterface[] = [
  // {
  //   name: 'Login',
  //   page: LoginPage,
  //   url: '/login',
  //   enabled: APP_ENVIRONMENT === 'production' ? false : true,
  //   display: true,
  // },
]

export const ProtectedRouteList = (user: User | null): RouteInterface[] => [
  // {
  //   name: 'Dashboard',
  //   page: DashboardPage,
  //   url: '/dashboard',
  //   enabled: true,
  //   icon: LayoutDashboard,
  //   display: true,
  // },
]
