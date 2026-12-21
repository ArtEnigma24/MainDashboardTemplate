import { LoaderCircle } from 'lucide-react';
import CathayLogo from '../../assets/CathayLogo.jpg'
import LoginBg from '../../assets/cathaylogin-CVBDG7GB.png'
import useHooks from './hooks'
import { Dialog, DialogContent, DialogTitle, IconButton } from '@mui/material';
import { X } from 'lucide-react'

const Login = () => {
const  {
    username, 
    setUsername,password,  
    setPassword, 
    loginUser,
    isLoading, 
    setIsLoading,
    handleLogin, 
    showError, 
    setShowError,  
    errorMessage, 
    setErrorMessage
    }= useHooks();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100 p-4">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">

        {/* Left panel – branding */}
        <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-green-700 to-emerald-500 flex-col items-center justify-center p-10 gap-6">
          <img src={LoginBg} alt="Cathay" className="w-64 object-contain rounded-xl shadow-lg" />
          <h2 className="text-white text-2xl font-bold text-center">Welcome Back!</h2>
          <p className="text-green-100 text-sm text-center leading-relaxed">
            Sign in to access your Cathay Pacific dashboard and manage your services.
          </p>
        </div>

        {/* Right panel – form */}
        <div className="w-full md:w-1/2 flex flex-col justify-center px-8 py-10 gap-6">
          {/* Logo */}
          <div className="flex flex-col items-center gap-2 mb-2">
            <img src={CathayLogo} alt="Cathay Logo" className="h-14 object-contain" />
            <h1 className="text-xl font-bold text-gray-800">Sign In</h1>
            <p className="text-sm text-gray-400">Enter your credentials to continue</p>
          </div>

          {/* Fields */}
          <form onSubmit={handleLogin}>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-600">Username</label>
              <input
                type="text"
                placeholder="Username"
                className="border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-green-400 transition"
                value={username} onChange={(e)=> {setUsername(e.target.value)}}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-600">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="border border-gray-200 rounded-lg 
                px-4 py-2.5 text-sm text-gray-700 outline-none 
                focus:ring-2 focus:ring-green-400 transition"
                value={password}
                onChange={(e)=> setPassword(e.target.value)}
              />
            </div>

            {/* <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-gray-500 cursor-pointer">
                <input type="checkbox" className="accent-green-600" />
                Remember me
              </label>
              <span className="text-green-600 hover:underline cursor-pointer font-medium">
                Forgot password?
              </span>
            </div> */}
          </div>

          {/* Button */}
          <button 
            className="w-full flex items-center mt-5 justify-center bg-green-700 hover:bg-green-800 text-white font-semibold py-2.5 rounded-lg transition-colors cursor-pointer disabled:opacity-70"
            type="submit"
            disabled={isLoading}
          >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
            <LoaderCircle size={18} className="animate-spin" />
            <span>Please wait...</span>
            </span>
          ) : (  "Sign in" )}
          </button>
          </form>
          <p className="text-center text-xs text-gray-400">
            &copy; {new Date().getFullYear()} Cathay Pacific. All rights reserved.
          </p>
        </div>
      </div>
      {showError && (
        <Dialog open={showError} onClose={() => setShowError(false)}>
          <DialogTitle className="flex items-center justify-between pr-2">
            <span>Authentication Failed</span>
            <IconButton size="small" onClick={() => setShowError(false)}>
              <X size={18} />
            </IconButton>
          </DialogTitle>
          <DialogContent>
            <p className="text-sm text-gray-600">Invalid username or password. Please try again.</p>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}

export default Login
