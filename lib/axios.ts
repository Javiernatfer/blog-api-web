import axios from "axios"
export const axiosInstance = axios.create({
    baseURL: "https://infantseed-us.backendless.app/api/data/Blog"
})