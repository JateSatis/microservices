import axios from "axios";

export const jobServiceClient = axios.create({
  baseURL: process.env.JOB_SERVICE_URL || "http://localhost:3002",
  timeout: 5000,
});

export const profileServiceClient = axios.create({
  baseURL: process.env.PROFILE_SERVICE_URL || "http://localhost:3003",
  timeout: 5000,
});

export const authServiceClient = axios.create({
  baseURL: process.env.AUTH_SERVICE_URL || "http://localhost:3001",
  timeout: 5000,
});
