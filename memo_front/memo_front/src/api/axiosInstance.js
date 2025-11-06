// src/api/axiosInstance.js
import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:8080", // 공통 prefix
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, // CORS에서 쿠키나 인증정보 쓸 때
});

export default axiosInstance;
