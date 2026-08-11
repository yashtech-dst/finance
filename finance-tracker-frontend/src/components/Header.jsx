import { NavLink, useNavigate } from "react-router"
import useAuth from "../hooks/useAuth";
import AuthApi from "../api/auth.api";

const Header = () => {
  const { user, loading, handleSetUser } = useAuth();
  const navigate = useNavigate();
  if (loading) return <div>Loading</div>

  const handleLogout = async () => {
    try {
      await AuthApi.logout();
      handleSetUser(null)

      navigate("/login")
    } catch { }
  }

  return (
    <nav className=" -mt-10 mb-10">
      <div className="mx-auto flex max-w-6xl shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] mt-4 rounded-md shadow items-center  justify-between px-6 py-4">
        <NavLink to="/" className="text-xl ">Finance Tracker</NavLink>
        <div className="flex gap-4 text-sm font-medium">
          {
            !user ? (
              <>
                <NavLink to="/login" className="italic underline text-xl">Login</NavLink>
                <NavLink to="/register" className="italic underline text-xl text-blue-400">Register</NavLink>
              </>
            ) : (
              <>
                <button onClick={handleLogout} className="italic underline text-[1.1rem]">Logout</button>
                <NavLink to="/transactions" className="italic underline  text-[1.1rem] text-blue-400">Transactions</NavLink>
                <NavLink to="/charts" className="italic underline  text-[1.1rem] text-blue-400">Charts</NavLink>
              </>
            )
          }

        </div>
      </div>
    </nav>
  )
}

export default Header;