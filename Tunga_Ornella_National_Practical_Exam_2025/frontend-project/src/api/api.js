import axios from "axios";

const API = "http://localhost:5000/api";

export const loginUser = (data) => axios.post(`${API}/auth/login`, data);
export const registerUser = (data) => axios.post(`${API}/auth/register`, data);

// ⚠️ MATCH BACKEND ROUTES EXACTLY
export const getSpareParts = () => axios.get(`${API}/sparePart`);
export const createSparePart = (data) => axios.post(`${API}/sparePart`, data);

export const getStockIn = () => axios.get(`${API}/stockIn`);
export const createStockIn = (data) => axios.post(`${API}/stockIn`, data);

export const getStockOut = () => axios.get(`${API}/stockOut`);
export const createStockOut = (data) => axios.post(`${API}/stockOut`, data);
