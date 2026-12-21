import { Navigate, useLocation } from 'react-router-dom'
import { APP_ENVIRONMENT } from '../api/config'
import type { ReactNode } from 'react'
// import { useMeQuery } from '../api/authSlice'
// import { Loader } from '../components/Loader'
import Cookies from 'js-cookie'

export const GuestGuard = ({ children }: { children: ReactNode }) => {
  const location = useLocation()

  // ------------ PRODUCTION ------------
  if (APP_ENVIRONMENT === 'production') {
    // const { isLoading, error } = useMeQuery()

    // if (isLoading) return <Loader />

    // // no error = authenticated
    // if (!error)
    //   return <Navigate to='/dashboard' replace state={{ from: location }} />

    return <>{children}</>
  }
  // ------------ DEVELOPMENT ------------
  else {
    const token = Cookies.get('access_token')

    if (token)
      return <Navigate to='/dashboard' replace state={{ from: location }} />

    return <>{children}</>
  }
}
