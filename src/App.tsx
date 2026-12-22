import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import Layout from './components/Layout/index'
import { SidebarProvider } from './components/Sidebar/context'
import { useAppSelector } from './components/app/hooks'
import Login from './components/Login/index'

function App() {
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated)
  return (
    <SidebarProvider>
    <Routes>
        <Route path="/login" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />} />
        <Route  path="/" element={isAuthenticated ? <Layout /> : <Navigate to="/login" replace />} />
        <Route path="/dashboard" element={isAuthenticated ? <Layout /> : <Navigate to="/login" replace />}/>
    </Routes>
</SidebarProvider>
  )
}

export default App
