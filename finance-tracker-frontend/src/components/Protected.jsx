import { Navigate, Outlet } from "react-router";
import useAuth from "../hooks/useAuth";

const Protected = ({needAuthenticate = false}) => {
    const {user, loading} = useAuth();
    
    if(loading) return <div>Loading.....</div> 

    if(user && !needAuthenticate) return <Navigate to={"/transactions"} />
    if(!user && needAuthenticate) return <Navigate to={"/login"} />

    return <Outlet />
}

export default Protected;