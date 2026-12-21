import { Navigate, useLocation } from 'react-router-dom'
import { APP_ENVIRONMENT } from '../api/config'
// import { Loader } from '../components/Loader'
// import { useMeQuery } from '../api/authSlice'
import Cookies from 'js-cookie'
import { useEffect, type ReactNode } from 'react'

export const AuthGuard = ({ children }: { children: ReactNode }) => {
  const location = useLocation()

  // -------- PRODUCTION --------
  if (APP_ENVIRONMENT === 'production') {
    // const { isLoading, error } = useMeQuery()

    // useEffect(() => {
    //   if (error) {
    //     window.location.replace('https://main.cathaylandinc.com/login')
    //   }
    // }, [error])

    // if (error) {
    //   return
    // }

    // if (isLoading) return <Loader />

    return <>{children}</>
  }
  // -------- DEVELOPMENT --------
  else {
    const token = Cookies.get('access_token')

    if (!token) {
      return <Navigate to='/login' replace state={{ from: location }} />
    }

    return <>{children}</>
  }
}
