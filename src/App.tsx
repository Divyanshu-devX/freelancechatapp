import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAppStore } from './store';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import Footer from './components/layout/Footer';
import Dashboard from './pages/Dashboard';
import Chat from './pages/Chat';
import Payment from './pages/Payment';
import Profile from './pages/Profile';
import Ratings from './pages/Ratings';

// Mock data for development
const mockUser = {
  id: '1',
  username: 'John Doe',
  email: 'john@example.com',
  rating: 4.8,
  isOnline: true,
  userType: 'freelancer' as const,
};

const App: React.FC = () => {
  const { user, setUser, setLoading } = useAppStore();

  useEffect(() => {
    // Check for existing auth token
    const token = localStorage.getItem('authToken');
    if (token) {
      // In a real app, you would validate the token with the backend
      setUser(mockUser);
    }
    setLoading(false);
  }, [setUser, setLoading]);

  // Show loading screen
  if (useAppStore.getState().isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex items-center space-x-2">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          <span className="text-gray-600">Loading...</span>
        </div>
      </div>
    );
  }

  // Show login page if not authenticated
  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary-600 rounded-lg flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-xl">F</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Welcome to FreelanceChat</h2>
            <p className="mt-2 text-gray-600">Sign in to your account</p>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <button
              onClick={() => {
                localStorage.setItem('authToken', 'mock-token');
                setUser(mockUser);
              }}
              className="w-full btn-primary"
            >
              Sign In (Demo)
            </button>
            
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                This is a demo application. Click "Sign In" to explore the features.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex">
        {/* Sidebar */}
        <div className="hidden lg:block lg:w-64 lg:flex-shrink-0">
          <Sidebar />
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <Header />

          {/* Page Content */}
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/chat" element={<Chat />} />
              <Route path="/payments" element={<Payment />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/ratings" element={<Ratings />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          {/* Footer */}
          <Footer />
        </div>
      </div>
    </Router>
  );
};

export default App;