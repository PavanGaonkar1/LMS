import axios from "axios";

const API = import.meta.env.VITE_API_URL;

export const loginUser = async (data) => {
  const response = await axios.post(`${API}/api/auth/login`, data);
  return response.data;
};

export const registerUser = async (data) => {
  const response = await axios.post(`${API}/api/auth/register`, data);
  return response.data;
};