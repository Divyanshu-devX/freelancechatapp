import { create } from 'zustand';
import { AppState, User, Chat, Job, Payment, Rating, Message } from '../types';

interface AppStore extends AppState {
  // Actions
  setUser: (user: User | null) => void;
  setChats: (chats: Chat[]) => void;
  addChat: (chat: Chat) => void;
  updateChat: (chatId: string, updates: Partial<Chat>) => void;
  addMessage: (chatId: string, message: Message) => void;
  setJobs: (jobs: Job[]) => void;
  addJob: (job: Job) => void;
  updateJob: (jobId: string, updates: Partial<Job>) => void;
  setPayments: (payments: Payment[]) => void;
  addPayment: (payment: Payment) => void;
  setRatings: (ratings: Rating[]) => void;
  addRating: (rating: Rating) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
}

export const useAppStore = create<AppStore>((set, get) => ({
  // Initial state
  user: null,
  chats: [],
  jobs: [],
  payments: [],
  ratings: [],
  isLoading: false,
  error: null,

  // Actions
  setUser: (user) => set({ user }),
  
  setChats: (chats) => set({ chats }),
  
  addChat: (chat) => set((state) => ({
    chats: [...state.chats, chat]
  })),
  
  updateChat: (chatId, updates) => set((state) => ({
    chats: state.chats.map(chat => 
      chat.id === chatId ? { ...chat, ...updates } : chat
    )
  })),
  
  addMessage: (chatId, message) => set((state) => ({
    chats: state.chats.map(chat => {
      if (chat.id === chatId) {
        return {
          ...chat,
          messages: [...chat.messages, message],
          lastMessage: message,
          unreadCount: chat.unreadCount + 1
        };
      }
      return chat;
    })
  })),
  
  setJobs: (jobs) => set({ jobs }),
  
  addJob: (job) => set((state) => ({
    jobs: [...state.jobs, job]
  })),
  
  updateJob: (jobId, updates) => set((state) => ({
    jobs: state.jobs.map(job => 
      job.id === jobId ? { ...job, ...updates } : job
    )
  })),
  
  setPayments: (payments) => set({ payments }),
  
  addPayment: (payment) => set((state) => ({
    payments: [...state.payments, payment]
  })),
  
  setRatings: (ratings) => set({ ratings }),
  
  addRating: (rating) => set((state) => ({
    ratings: [...state.ratings, rating]
  })),
  
  setLoading: (isLoading) => set({ isLoading }),
  
  setError: (error) => set({ error }),
  
  clearError: () => set({ error: null }),
}));