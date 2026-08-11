import { useEffect, useState } from "react"
import AuthApi from "../../api/auth.api";
import AuthContext from "../AuthContext";

const AuthContextProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true);
  
  const fetchMe = async () => {
    try {
      const data = await AuthApi.getMe();
      const mainUser = data?.data?.user
      setUser(data)
    } catch { }
    finally {
      setLoading(false);
    }
  }

  const handleSetUser = (user) => setUser(user);
  
  useEffect(() => {
    fetchMe();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, handleSetUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContextProvider;