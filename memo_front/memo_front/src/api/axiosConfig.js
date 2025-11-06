// src/api/axiosConfig.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080", // Spring Boot 서버 주소
});

export default api;
