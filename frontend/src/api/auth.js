// src/api/auth.js
import axios from "axios";

// 🔥 Base URL of your backend
const API_URL = "http://localhost:5000/api/auth";

/**
 * Register a new user
 * @param {Object} userData - { email, password }
 */
export const register = async (userData) => {
  const res = await axios.post(`${API_URL}/register`, userData);
  return res.data; // returns { _id, email, token }
};

/**
 * Login an existing user
 * @param {Object} userData - { email, password }
 */
export const login = async (userData) => {
  const res = await axios.post(`${API_URL}/login`, userData);
  return res.data; // returns { _id, email, token }
};

/**
 * Get the logged-in user's profile (protected route)
 * @param {string} token - JWT token
 */
export const getProfile = async (token) => {
  const res = await axios.get(`${API_URL}/profile`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data; // returns { _id, email }
};