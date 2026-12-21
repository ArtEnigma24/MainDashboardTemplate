import { useState } from "react"
import { useNavigate } from "react-router-dom";

import { useLoginMutation } from "../../api/loginSlice";
export const useHooks = () => {

    const [username, setUsername] = useState(""); 
    const [password, setPassword] = useState("");
    const [loginUser,] = useLoginMutation();
    const [isLoading, setIsLoading] = useState(false);
    const [showError, setShowError] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const navigate = useNavigate();
    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
         e.preventDefault();
        try{
            setIsLoading(true);
            const response = await loginUser({ username,  password}).unwrap();
            localStorage.setItem("usersCred", JSON.stringify(response));
            const usersCred = JSON.parse(localStorage.getItem("usersCred") || "{}");
            console.log("user cred", usersCred);
            setIsLoading(false);
            navigate("/dashboard");
        }
        catch(error:any){
                setIsLoading(false);
                setShowError(error.data.message);
                console.log("auth error", error)

        }
    }
    return {username, setUsername,password,  setPassword, loginUser, isLoading, setIsLoading, handleLogin, showError, setShowError,  errorMessage, setErrorMessage}
    
}
export default useHooks;