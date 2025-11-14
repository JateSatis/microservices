import axios from "axios";

export const jobServiceClient = axios.create({
  baseURL: process.env.JOB_SERVICE_URL || "http://localhost:3002",
  timeout: 5000,
});

export const applicationServiceClient = axios.create({
  baseURL: process.env.APPLICATION_SERVICE_URL || "http://localhost:3004",
  timeout: 5000,
});
