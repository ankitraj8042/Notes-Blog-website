const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Get token from localStorage
const getToken = () => localStorage.getItem('token');

// Set auth header
const authHeader = () => ({
  'Content-Type': 'application/json',
  ...(getToken() && { Authorization: `Bearer ${getToken()}` })
});

// Auth API
export const authAPI = {
  register: async (name, email, password) => {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    });
    return res.json();
  },

  login: async (email, password) => {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    return res.json();
  },

  getProfile: async () => {
    const res = await fetch(`${API_URL}/auth/me`, {
      headers: authHeader()
    });
    return res.json();
  }
};

// Notes API
export const notesAPI = {
  getAll: async () => {
    const res = await fetch(`${API_URL}/notes`, {
      headers: authHeader()
    });
    return res.json();
  },

  getById: async (id) => {
    const res = await fetch(`${API_URL}/notes/${id}`, {
      headers: authHeader()
    });
    return res.json();
  },

  create: async (title, content, tags = []) => {
    const res = await fetch(`${API_URL}/notes`, {
      method: 'POST',
      headers: authHeader(),
      body: JSON.stringify({ title, content, tags })
    });
    return res.json();
  },

  update: async (id, data) => {
    const res = await fetch(`${API_URL}/notes/${id}`, {
      method: 'PUT',
      headers: authHeader(),
      body: JSON.stringify(data)
    });
    return res.json();
  },

  delete: async (id) => {
    const res = await fetch(`${API_URL}/notes/${id}`, {
      method: 'DELETE',
      headers: authHeader()
    });
    return res.json();
  }
};
