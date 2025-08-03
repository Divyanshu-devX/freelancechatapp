import axios from 'axios';
import { User, Chat, Job, Payment, Rating, Message } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth endpoints
export const authAPI = {
  login: (email: string, password: string) =>
    api.post<{ token: string; user: User }>('/auth/login', { email, password }),
  
  register: (userData: Partial<User> & { password: string }) =>
    api.post<{ token: string; user: User }>('/auth/register', userData),
  
  logout: () => api.post('/auth/logout'),
  
  getProfile: () => api.get<User>('/auth/profile'),
  
  updateProfile: (userData: Partial<User>) =>
    api.put<User>('/auth/profile', userData),
};

// Chat endpoints
export const chatAPI = {
  getChats: () => api.get<Chat[]>('/chats'),
  
  getChat: (chatId: string) => api.get<Chat>(`/chats/${chatId}`),
  
  createChat: (participantIds: string[]) =>
    api.post<Chat>('/chats', { participantIds }),
  
  sendMessage: (chatId: string, content: string) =>
    api.post<Message>(`/chats/${chatId}/messages`, { content }),
  
  markAsRead: (chatId: string) =>
    api.put(`/chats/${chatId}/read`),
};

// Job endpoints
export const jobAPI = {
  getJobs: (filters?: any) => api.get<Job[]>('/jobs', { params: filters }),
  
  getJob: (jobId: string) => api.get<Job>(`/jobs/${jobId}`),
  
  createJob: (jobData: Partial<Job>) =>
    api.post<Job>('/jobs', jobData),
  
  updateJob: (jobId: string, jobData: Partial<Job>) =>
    api.put<Job>(`/jobs/${jobId}`, jobData),
  
  deleteJob: (jobId: string) => api.delete(`/jobs/${jobId}`),
  
  applyForJob: (jobId: string) =>
    api.post(`/jobs/${jobId}/apply`),
  
  acceptJob: (jobId: string, freelancerId: string) =>
    api.post(`/jobs/${jobId}/accept`, { freelancerId }),
};

// Payment endpoints
export const paymentAPI = {
  getPayments: () => api.get<Payment[]>('/payments'),
  
  getPayment: (paymentId: string) => api.get<Payment>(`/payments/${paymentId}`),
  
  createPayment: (paymentData: Partial<Payment>) =>
    api.post<Payment>('/payments', paymentData),
  
  processPayment: (paymentId: string) =>
    api.post(`/payments/${paymentId}/process`),
  
  getPaymentHistory: (userId: string) =>
    api.get<Payment[]>(`/payments/history/${userId}`),
};

// Rating endpoints
export const ratingAPI = {
  getRatings: (userId: string) => api.get<Rating[]>(`/ratings/${userId}`),
  
  createRating: (ratingData: Partial<Rating>) =>
    api.post<Rating>('/ratings', ratingData),
  
  updateRating: (ratingId: string, ratingData: Partial<Rating>) =>
    api.put<Rating>(`/ratings/${ratingId}`, ratingData),
  
  deleteRating: (ratingId: string) => api.delete(`/ratings/${ratingId}`),
};

export default api;