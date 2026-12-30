import axios from "axios";

const instance = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

// Send the JWT with every request when the user is signed in.
instance.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

// The API sends errors as { message }. Fall back when it can't be reached.
export const getErrorMessage = (error) =>
    error.response?.data?.message || "Could not reach the server";

export default instance;
