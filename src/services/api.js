import axios from "axios";

const API = axios.create({
  baseURL: "ecommerce-backend-production-6b16.up.railway.app/api"
});

export default API;
