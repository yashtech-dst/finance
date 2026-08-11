import axiosClient from "../config/axiosClient"

const AuthApi = {
    getMe: async () => {
        const data = await axiosClient.get("/me")

        return data;
    },
    login: async (payload) => {
        const data = await axiosClient.post('/auth/login', payload)
        return data;
    },
    register: async (payload) => {
        const data = await axiosClient.post("/auth/register", payload);

        return data;
    },
    logout: async () => {
        await axiosClient.post("/auth/logout")
    },
}

export default AuthApi;