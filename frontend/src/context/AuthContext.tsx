import { createContext, type ReactNode, useContext } from 'react'
import { useAppDispatch, useAppSelector } from '../store'
// import {
//   authApi,
//   loginUser,
//   logoutUser,
//   setCredentials,
// } from '../api/authSlice'
import { useLocation, useNavigate } from 'react-router-dom'
// import Cookies from 'js-cookie'
// import { APP_ENVIRONMENT } from '../api/config'
import type { User } from '../models/User'

interface AuthContextType {
  user: User | null
  login: (username: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  // const navigate = useNavigate()
  const location = useLocation()
  // const from = (location.state as any)?.from || { pathname: '/dashboard' }
  // const dispatch = useAppDispatch()
  const { user } = useAppSelector((state) => state.auth)

  const login = async (username: string) => {
    // const result = await dispatch(loginUser({ username }))
    // if (loginUser.fulfilled.match(result)) {
    //   dispatch(setCredentials(result.payload.user))
    //   navigate(from, { replace: true })
    // } else {
    //   throw new Error('Invalid credentials or user not found')
    // }
  }

  const logout = async () => {
    // const result = await dispatch(logoutUser())
    // if (logoutUser.fulfilled.match(result)) {
    //   Cookies.remove('token')
    //   if (APP_ENVIRONMENT === 'production') {
    //     dispatch(authApi.util.resetApiState())
    //   }
    //   navigate('/login', { replace: true })
    // }
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext)

  if (!context) throw new Error('useAuth must be used within AuthProvider')

  return context
}
