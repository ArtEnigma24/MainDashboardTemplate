import { useState } from 'react'
import { useChangeDetailsMutation } from '../../services/dashBoardApi'
import Swal from 'sweetalert2'

export const useHooks = () => {
  const [changeDetails, { isLoading }] = useChangeDetailsMutation()
  const [fname, setFname] = useState('')
  const [newPassword, setNewPassword] = useState('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    try {
      await changeDetails({ fname, newPassword }).unwrap()
      Swal.fire({
        toast: true,
        position: 'top-end',
        icon: 'success',
        title: 'Details updated successfully!',
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
      })
      setFname('')
      setNewPassword('')
    } catch (error: any) {
      Swal.fire({
        toast: true,
        position: 'top-end',
        icon: 'error',
        title: error?.data?.message ?? 'Something went wrong.',
        showConfirmButton: false,
        timer: 3000,
      })
    }
  }

  return {
    fname,
    setFname,
    newPassword,
    setNewPassword,
    isLoading,
    handleSubmit,
  }
}
