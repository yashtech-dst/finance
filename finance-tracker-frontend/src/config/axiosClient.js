import axios from 'axios';

const axiosClient = axios.create({
	baseURL: import.meta.env.VITE_BASE_URL,
	withCredentials: true,
});

axiosClient.interceptors.response.use(
	(response) => response,
	async (error) => {
		const originalRequest = error.config;

		console.log(originalRequest._retry)

		if (error.response.status === 401 && !originalRequest._retry && !originalRequest.url.includes("/auth/refresh-token")) {
			originalRequest._retry = true;

			try {
				await axiosClient.post("/auth/refresh-token");
				return axios(originalRequest);
			} catch (err) {
				console.log("redirect")
				window.history.replaceState({ page: "login" }, "Login", "/login");
				return Promise.reject(err);
			}
		}
		return Promise.reject(error);
	}
);

export default axiosClient;