import axios from "axios";

const API = axios.create({
  baseURL: "https://ecommerce-backend-production-fbbc.up.railway.api"
});

export default API;
