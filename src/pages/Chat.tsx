import React, { useState, useEffect } from 'react';
import { Search, MoreVertical, Phone, Video, Info } from 'lucide-react';
import { useAppStore } from '../store';
import MessageList from '../components/chat/MessageList';
import ChatBox from '../components/chat/ChatBox';
import { Chat as ChatType, User, Message } from '../types';
import { getInitials, getRelativeTime, truncateText } from '../utils';

const Chat: React.FC = () => {
  const { user, chats, addMessage } = useAppStore();
  const [selectedChat, setSelectedChat] = useState<ChatType | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Mock data for development
  const mockChats: ChatType[] = [
    {
      id: '1',
      participants: [
        { id: '1', username: 'John Doe', email: 'john@example.com', rating: 4.8, isOnline: true, userType: 'freelancer' },
        { id: '2', username: 'Jane Smith', email: 'jane@example.com', rating: 4.9, isOnline: false, userType: 'client' }
      ],
      messages: [
        {
          id: '1',
          content: 'Hi! I saw your job posting for web development. Are you still looking for a freelancer?',
          senderId: '2',
          receiverId: '1',
          timestamp: new Date(Date.now() - 3600000),
          isRead: true
        },
        {
          id: '2',
          content: 'Yes, absolutely! I\'m looking for someone to help with a React project. What\'s your experience?',
          senderId: '1',
          receiverId: '2',
          timestamp: new Date(Date.now() - 1800000),
          isRead: true
        },
        {
          id: '3',
          content: 'I have 5 years of experience with React and TypeScript. I can start immediately.',
          senderId: '2',
          receiverId: '1',
          timestamp: new Date(Date.now() - 900000),
          isRead: false
        }
      ],
      unreadCount: 1
    },
    {
      id: '2',
      participants: [
        { id: '1', username: 'John Doe', email: 'john@example.com', rating: 4.8, isOnline: true, userType: 'freelancer' },
        { id: '3', username: 'Mike Johnson', email: 'mike@example.com', rating: 4.7, isOnline: true, userType: 'client' }
      ],
      messages: [
        {
          id: '4',
          content: 'The project is completed! Please review the final deliverables.',
          senderId: '1',
          receiverId: '3',
          timestamp: new Date(Date.now() - 7200000),
          isRead: true
        }
      ],
      unreadCount: 0
    }
  ];

  useEffect(() => {
    // In a real app, you would fetch chats from the API
    if (chats.length === 0) {
      // Add mock chats to store
      mockChats.forEach(chat => {
        // This would be handled by the store
      });
    }
  }, [chats]);

  const filteredChats = mockChats.filter(chat => {
    const otherParticipant = chat.participants.find(p => p.id !== user?.id);
    return otherParticipant?.username.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const handleSendMessage = async (content: string) => {
    if (!selectedChat || !user) return;

    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));

    const newMessage: Message = {
      id: Date.now().toString(),
      content,
      senderId: user.id,
      receiverId: selectedChat.participants.find(p => p.id !== user.id)?.id || '',
      timestamp: new Date(),
      isRead: false
    };

    // In a real app, you would send this to the API
    console.log('Sending message:', newMessage);
    
    setIsLoading(false);
  };

  const getOtherParticipant = (chat: ChatType): User | null => {
    return chat.participants.find(p => p.id !== user?.id) || null;
  };

  return (
    <div className="h-screen flex bg-white">
      {/* Chat List */}
      <div className="w-80 border-r border-gray-200 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Messages</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Chat List */}
        <div className="flex-1 overflow-y-auto">
          {filteredChats.map((chat) => {
            const otherParticipant = getOtherParticipant(chat);
            const lastMessage = chat.messages[chat.messages.length - 1];
            
            if (!otherParticipant) return null;

            return (
              <div
                key={chat.id}
                onClick={() => setSelectedChat(chat)}
                className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors ${
                  selectedChat?.id === chat.id ? 'bg-primary-50 border-primary-200' : ''
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full bg-primary-600 flex items-center justify-center">
                      {otherParticipant.avatar ? (
                        <img
                          src={otherParticipant.avatar}
                          alt={otherParticipant.username}
                          className="w-12 h-12 rounded-full"
                        />
                      ) : (
                        <span className="text-white font-medium">
                          {getInitials(otherParticipant.username)}
                        </span>
                      )}
                    </div>
                    {otherParticipant.isOnline && (
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-medium text-gray-900 truncate">
                        {otherParticipant.username}
                      </h3>
                      {lastMessage && (
                        <span className="text-xs text-gray-500">
                          {getRelativeTime(lastMessage.timestamp)}
                        </span>
                      )}
                    </div>
                    
                    {lastMessage && (
                      <p className="text-sm text-gray-600 truncate mt-1">
                        {truncateText(lastMessage.content, 50)}
                      </p>
                    )}
                    
                    {chat.unreadCount > 0 && (
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-xs text-gray-500">
                          {lastMessage?.senderId === user?.id ? 'You' : otherParticipant.username}
                        </span>
                        <span className="bg-primary-600 text-white text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
                          {chat.unreadCount}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {selectedChat ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center">
                    {getOtherParticipant(selectedChat)?.avatar ? (
                      <img
                        src={getOtherParticipant(selectedChat)?.avatar}
                        alt={getOtherParticipant(selectedChat)?.username}
                        className="w-10 h-10 rounded-full"
                      />
                    ) : (
                      <span className="text-white font-medium">
                        {getInitials(getOtherParticipant(selectedChat)?.username || '')}
                      </span>
                    )}
                  </div>
                  {getOtherParticipant(selectedChat)?.isOnline && (
                    <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></div>
                  )}
                </div>
                
                <div>
                  <h3 className="text-lg font-medium text-gray-900">
                    {getOtherParticipant(selectedChat)?.username}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {getOtherParticipant(selectedChat)?.isOnline ? 'Online' : 'Offline'}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <button className="p-2 text-gray-400 hover:text-gray-600">
                  <Phone className="h-5 w-5" />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600">
                  <Video className="h-5 w-5" />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600">
                  <Info className="h-5 w-5" />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600">
                  <MoreVertical className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <MessageList
              messages={selectedChat.messages}
              currentUser={user!}
              otherUser={getOtherParticipant(selectedChat)!}
              isLoading={isLoading}
            />

            {/* Chat Input */}
            <ChatBox
              onSendMessage={handleSendMessage}
              isLoading={isLoading}
            />
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Select a conversation</h3>
              <p className="text-gray-500">Choose a chat from the list to start messaging</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Chat;