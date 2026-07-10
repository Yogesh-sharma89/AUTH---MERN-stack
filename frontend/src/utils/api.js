import axios from "axios";


const api = axios.create({
    baseURL:import.meta.env.VITE_API_BASE_URL,
    timeout:10000, //10 sec 
    timeoutErrorMessage:"Axios timeout over",
    withCredentials:true,
})

export default api;