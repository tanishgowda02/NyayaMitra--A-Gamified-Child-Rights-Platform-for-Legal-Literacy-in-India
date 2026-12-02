// src/utils/api.js
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

export const getAuthSession = () => {
  try {
    const raw = localStorage.getItem('nyayamitra_auth');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const saveAuthSession = (sessionData) => {
  localStorage.setItem('nyayamitra_auth', JSON.stringify(sessionData));
};

export const clearAuthSession = () => {
  localStorage.removeItem('nyayamitra_auth');
};

export const apiRequest = async (endpoint, method = 'GET', body = null) => {
  const session = getAuthSession();
  const headers = { 'Content-Type': 'application/json' };
  if (session?.token) {
    headers.Authorization = `Bearer ${session.token}`;
  }

  const res = await fetch(`${API_BASE}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : null,
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Something went wrong');
  }
  return data;
};

// Sync student XP, completed stages, and equipped shop gear to MongoDB
export const syncStudentProgressToDB = async (progressData) => {
  const session = getAuthSession();
  if (!session || session.role !== 'student') return null;
  try {
    return await apiRequest('/student/progress', 'PUT', progressData);
  } catch (err) {
    console.warn('Cloud sync skipped:', err.message);
    return null;
  }
};