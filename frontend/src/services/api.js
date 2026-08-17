import axios from "axios";

const api = axios.create({
  baseURL: "https://company-management-system-9aji.onrender.com/api/",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;