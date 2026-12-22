import { UserPlus } from 'lucide-react'

const Register = () => {
  return (
    <div className="flex items-center justify-center mt-[100px] rounded-md">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-visible">
        <div className="bg-gradient-to-br from-green-700 to-emerald-500 px-8 py-8 flex flex-col items-center gap-3">
          <div className="bg-white/20 p-3 rounded-full">
            <UserPlus size={28} className="text-white" />
          </div>
          <h2 className="text-white text-xl font-bold">Register Employee</h2>
          <p className="text-green-100 text-sm text-center leading-relaxed">
            Create a new employee account
          </p>
        </div>
        <div className="px-8 py-8 text-center text-gray-400 text-sm">
          Coming soon...
        </div>
      </div>
    </div>
  )
}

export default Register
