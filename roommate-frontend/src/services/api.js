import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:5000",
});

// AUTH
export const signupUser = (data) => API.post("/api/signup", data);
export const loginUser = (data) => API.post("/api/login", data);

// PROFILE
export const saveProfile = (data) => API.post("/api/profile", data);
export const getProfiles = (params) =>
  API.get("/api/profile", { params });

// ✅ REQUIRED
export const checkProfile = (userId) =>
  API.get(`/api/profile/${userId}`);

// LIKE
export const likeUser = (data) =>
  API.post("/api/like", data);