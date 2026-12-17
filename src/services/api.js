import axios from "axios";

const api = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 25000, // увеличили с 10000 до 25000
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
