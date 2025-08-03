export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  rating: number;
  isOnline: boolean;
  userType: 'freelancer' | 'client';
}

export interface Message {
  id: string;
  content: string;
  senderId: string;
  receiverId: string;
  timestamp: Date;
  isRead: boolean;
}

export interface Chat {
  id: string;
  participants: User[];
  messages: Message[];
  lastMessage?: Message;
  unreadCount: number;
}

export interface Job {
  id: string;
  title: string;
  description: string;
  budget: number;
  currency: string;
  clientId: string;
  freelancerId?: string;
  status: 'open' | 'in-progress' | 'completed' | 'cancelled';
  createdAt: Date;
  deadline?: Date;
}

export interface Payment {
  id: string;
  jobId: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed';
  fromUserId: string;
  toUserId: string;
  createdAt: Date;
  completedAt?: Date;
}

export interface Rating {
  id: string;
  jobId: string;
  fromUserId: string;
  toUserId: string;
  rating: number;
  comment: string;
  createdAt: Date;
}

export interface AppState {
  user: User | null;
  chats: Chat[];
  jobs: Job[];
  payments: Payment[];
  ratings: Rating[];
  isLoading: boolean;
  error: string | null;
}