import { useCallback, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { toast } from 'react-toastify'
import { debounce } from 'lodash'
export const useHooks = () => {
  const { login } = useAuth()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const onLogin = async () => {
    setIsLoading(true)
    try {
      setIsLoading(true)
      console.log('username', username)
      console.log('password', password)
      await login(username, password)
      setIsLoading(false)
    } catch (error: any) {
      setIsLoading(false)
      toast.error(
        error.response?.data?.message || 'Invalid username or password.',
      )
      console.log(error)
    }
  }
  const debounceLogin = useCallback(
    debounce(() => {
      onLogin()
    }, 1000),
    [username, password],
  )
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    debounceLogin()
  }
  return {
    isLoading,
    username,
    setUsername,
    handleSubmit,
    password,
    setPassword,
  }
}
