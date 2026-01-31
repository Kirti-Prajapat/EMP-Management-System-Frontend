import axios from "axios";

const API = axios.create({
  baseURL: "https://emp-management-system-backend-cpxl.onrender.com/api",
});

// Add token to request headers
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export default API;
