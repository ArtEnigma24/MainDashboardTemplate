import { createContext, type ReactNode, useContext } from 'react'
import { useAppDispatch, useAppSelector } from '../store'
import Cookies from 'js-cookie'
import { useLocation, useNavigate } from 'react-router-dom'
// import Cookies from 'js-cookie'
// import { APP_ENVIRONMENT } from '../api/config'
import type { User } from '../models/User'
import { loginUser, logoutUser, setCredentials } from '../api/authSlice'
import { useDashboardAccessQuery } from '../api/dashboardSlice'

interface AuthContextType {
  user: User | null
  usersCred: User | null
  login: (username: string, password: string) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as any)?.from || { pathname: '/dashboard' }
  const dispatch = useAppDispatch()
  const { user } = useAppSelector((state) => state.auth)
  const { data: dashboardAccess } = useDashboardAccessQuery(undefined, {
    skip: !user,
  })
  const login = async (username: string, password: string) => {
    const result = await dispatch(loginUser({ username, password })).unwrap()
    dispatch(setCredentials(result.user))
    navigate(from, { replace: true })
  }

  const logout = async () => {
    const result = await dispatch(logoutUser())
    if (logoutUser.fulfilled.match(result)) {
      Cookies.remove('token')
      navigate('/login', { replace: true })
    }
  }

  return (
    <AuthContext.Provider value={{ user, usersCred: user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext)

  if (!context) throw new Error('useAuth must be used within AuthProvider')

  return context
}
