import { useState } from 'react'
// import { useResetPasswordMutation } from "../../services/dashBoardApi";
// import Swal from 'sweetalert2';

export const useHooks = () => {
  // const [resetPassword] = useResetPasswordMutation();
  const [employeeId, setEmployeeId] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isError, setIsError] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [isSuccess, setIsSucess] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const handleResetPassword = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    try {
      setIsLoading(true)
      // await resetPassword({ employeeId }).unwrap();
      setIsSucess(true)
      setIsError(false)
      // Swal.fire({
      //     toast: true,
      //     position: "top-end",
      //     icon: "success",
      //     title: "Password successfully reset!",
      //     showConfirmButton: false,
      //     timer: 3000,
      //     timerProgressBar: true
      // });
    } catch (error: any) {
      setIsError(true)
      setIsSucess(false)
      // Swal.fire({
      //     toast: true,
      //     position: "top-end",
      //     icon: "error",
      //     title: error?.data?.message,
      //     showConfirmButton: false,
      //     timer: 3000
      // });
    } finally {
      setIsLoading(false)
      setEmployeeId('')
    }
  }
  return {
    employeeId,
    setEmployeeId,
    isLoading,
    isError,
    errorMessage,
    isSuccess,
    successMessage,
    handleResetPassword,
  }
}
