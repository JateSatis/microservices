import axios, { AxiosInstance } from "axios";

const authServiceClient: AxiosInstance = axios.create({
  baseURL: process.env.AUTH_SERVICE_URL || "http://localhost:3001",
  timeout: 5000,
});

export default authServiceClient;
