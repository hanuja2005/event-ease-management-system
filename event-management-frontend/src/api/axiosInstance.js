import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:5000/api", // or your backend link
});

export default axiosInstance;
