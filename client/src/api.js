// src/api.js
const API_BASE = "http://localhost:5000/api";

const token = () => localStorage.getItem("token");

const authHeaders = () => ({
  "Content-Type": "application/json",
  ...(token() ? { Authorization: "Bearer " + token() } : {}),
});

// Auth
export const register = async (data) => {
  try {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (!res.ok) return { error: json.error || "Registration failed" };
    return json;
  } catch (err) {
    console.error("register error:", err);
    return { error: "Network error" };
  }
};

export const login = async (data) => {
  try {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (!res.ok) return { error: json.error || "Login failed" };
    return json;
  } catch (err) {
    console.error("login error:", err);
    return { error: "Network error" };
  }
};

// services
export const listServices = async (q) => {
  try {
    const query = q ? `?q=${encodeURIComponent(q)}` : "";
    const res = await fetch(`${API_BASE}/services${query}`, {
      headers: authHeaders(),
    });
    return await res.json();
  } catch (err) {
    console.error("listServices error:", err);
    return [];
  }
};

export const getService = async (id) => {
  try {
    const res = await fetch(`${API_BASE}/services/${id}`, {
      headers: authHeaders(),
    });
    return await res.json();
  } catch (err) {
    console.error("getService error:", err);
    return { error: "Failed to fetch service" };
  }
};

export const createService = async (data) => {
  try {
    const res = await fetch(`${API_BASE}/services`, {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (err) {
    console.error("createService error:", err);
    return { error: "Failed to create service" };
  }
};

// bookings, reviews (similar pattern)
export const createBooking = async (data) => {
  try {
    const res = await fetch(`${API_BASE}/bookings`, {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (err) {
    console.error("createBooking error:", err);
    return { error: "Failed to create booking" };
  }
};

export const getReviews = async (serviceId) => {
  try {
    const res = await fetch(`${API_BASE}/reviews/${serviceId}`, {
      headers: authHeaders(),
    });
    return await res.json();
  } catch (err) {
    console.error("getReviews error:", err);
    return [];
  }
};

export const addReview = async (data) => {
  try {
    const res = await fetch(`${API_BASE}/reviews`, {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (err) {
    console.error("addReview error:", err);
    return { error: "Failed to submit review" };
  }
};
