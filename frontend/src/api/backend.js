import axios from 'axios';

const backend = axios.create({
    baseURL: import.meta.env.VITE_BACKEND_URL || 'http://localhost:2011/api/'
});

// Attach the token to every request
backend.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token)
        config.headers.Authorization = `Bearer ${token}`;
    return config;
});

// Text for a toast: the backend's { error } field, or the network error
export const errorMessage = (err) => err.response?.data?.error ?? err.message;

// <video> and <img> load these URLs directly, without the axios instance
export const videoUrl = (vlogId) => `${backend.defaults.baseURL}vlog/video?id=${vlogId}`;

export const avatarUrl = (userId, version) => `${backend.defaults.baseURL}user/avatar?id=${userId}&v=${version}`;

export default backend;
