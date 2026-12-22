
import { useSelector } from "react-redux"
import { Outlet, Navigate } from "react-router-dom";
import type { RootState } from "../../store";
const ProtectedRoute = () => {
    const isAuthenticated = useSelector(
        (state:RootState) => state.auth.isAuthenticated
    ); 
    return isAuthenticated ? <Outlet/> : <Navigate to="/login" replace />;
};
export default ProtectedRoute