import axios from "axios";

const BACKEND_URL = "http://localhost:8081";

// ==========================================
// LOGIN & AUTH
// ==========================================
export const login = async (email, password) => {
  try {
    const url = `${BACKEND_URL}/api/auth/login`;
    const res = await axios.post(url, { email, password });
    return res.data;
  } catch (error) {
    console.error("Login failed:", error);
    throw error;
  }
};

export const signup = async (name, email, password) => {
  try {
    const url = `${BACKEND_URL}/api/auth/register`;
    const res = await axios.post(url, { name, email, password });
    return res.data;
  } catch (error) {
    console.error("Registration failed:", error);
    throw error;
  }
};

// ==========================================
// FLIGHTS
// ==========================================
export const getFlights = async (from, to) => {
  try {
    // Added /search to match the Java backend
    const url = `${BACKEND_URL}/api/flights/search?from=${from}&to=${to}`;
    const res = await axios.get(url);
    return res.data;
  } catch (error) {
    console.error("Error fetching flights:", error);
    throw error;
  }
};

// ==========================================
// HOTELS
// ==========================================
export const getHotels = async (city) => {
  try {
    // Added /search to match the Java backend
    const url = `${BACKEND_URL}/api/hotels/search?city=${city}`;
    const res = await axios.get(url);
    return res.data;
  } catch (error) {
    console.error("Error fetching hotels:", error);
    throw error;
  }
};