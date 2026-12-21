import { lazy, type JSX } from 'react'
import { AuthRouteList, ProtectedRouteList } from './constants/Routes'
import { Navigate, Route, Routes } from 'react-router-dom'
import type { User } from './models/User'
import { ProtectedLayout } from './pages/layouts/ProtectedLayout'
import { useAuth } from './context/AuthContext'
import { GuestGuard } from './routes/GuestGuard'
import { AuthGuard } from './routes/AuthGuard'

const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
)

const renderAuthRoutes = () =>
  AuthRouteList.filter((item) => item.enabled).map((item) => {
    if (!item.page) return null
    const Page = item.page

    return (
      <Route
        key={item.url}
        path={item.url}
        element={
          <GuestGuard>
            <Page />
          </GuestGuard>
        }
      />
    )
  })

const renderProtectedRoutes = (user: User | null) => {
  const routes: JSX.Element[] = []

  ProtectedRouteList(user).forEach((item) => {
    const canAccess = item.enabled

    if (canAccess && item.page) {
      const Page = item.page
      routes.push(
        <Route
          key={item.url}
          path={item.url}
          element={
            <AuthGuard>
              <ProtectedLayout>
                <Page />
              </ProtectedLayout>
            </AuthGuard>
          }
        />,
      )
    }
  })

  return routes
}

export const App = () => {
  const { user } = useAuth()

  return (
    <>
      <Routes>
        <Route path='/' element={<Navigate to='/login' replace />} />
        {renderAuthRoutes()}
        {renderProtectedRoutes(user)}
        <Route
          path='*'
          element={
            // <Suspense fallback={<Loader />}>
            <NotFoundPage />
            // </Suspense>
          }
        />
      </Routes>

      {/* <ToastContainer
        style={{ zIndex: 9999 }}
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        pauseOnHover
      /> */}
    </>
  )
}
