import React, { useRef, useEffect } from 'react';
import { Message, User } from '../../types';
import { getRelativeTime, getInitials } from '../../utils';
import { cn } from '../../utils';

interface MessageListProps {
  messages: Message[];
  currentUser: User;
  otherUser: User;
  isLoading?: boolean;
}

const MessageList: React.FC<MessageListProps> = ({
  messages,
  currentUser,
  otherUser,
  isLoading = false,
}) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const isOwnMessage = (message: Message) => {
    return message.senderId === currentUser.id;
  };

  const getMessageGroup = (messages: Message[], index: number) => {
    const currentMessage = messages[index];
    const prevMessage = index > 0 ? messages[index - 1] : null;
    
    if (!prevMessage) return 'start';
    
    const isSameSender = currentMessage.senderId === prevMessage.senderId;
    const timeDiff = new Date(currentMessage.timestamp).getTime() - new Date(prevMessage.timestamp).getTime();
    const isWithin5Minutes = timeDiff < 5 * 60 * 1000;
    
    if (isSameSender && isWithin5Minutes) {
      return 'middle';
    }
    
    return 'start';
  };

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="flex items-center space-x-2">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-600"></div>
          <span className="text-gray-500">Loading messages...</span>
        </div>
      </div>
    );
  }

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No messages yet</h3>
          <p className="text-gray-500">Start a conversation with {otherUser.username}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4">
      {messages.map((message, index) => {
        const isOwn = isOwnMessage(message);
        const groupType = getMessageGroup(messages, index);
        const showAvatar = groupType === 'start';
        const showTime = groupType === 'start' || index === messages.length - 1;

        return (
          <div
            key={message.id}
            className={cn(
              'flex',
              isOwn ? 'justify-end' : 'justify-start'
            )}
          >
            <div className={cn(
              'flex max-w-xs lg:max-w-md',
              isOwn ? 'flex-row-reverse' : 'flex-row'
            )}>
              {/* Avatar */}
              {showAvatar && (
                <div className={cn(
                  'flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium',
                  isOwn ? 'ml-2' : 'mr-2'
                )}>
                  {isOwn ? (
                    currentUser.avatar ? (
                      <img
                        src={currentUser.avatar}
                        alt={currentUser.username}
                        className="w-8 h-8 rounded-full"
                      />
                    ) : (
                      <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center">
                        {getInitials(currentUser.username)}
                      </div>
                    )
                  ) : (
                    otherUser.avatar ? (
                      <img
                        src={otherUser.avatar}
                        alt={otherUser.username}
                        className="w-8 h-8 rounded-full"
                      />
                    ) : (
                      <div className="w-8 h-8 bg-gray-600 text-white rounded-full flex items-center justify-center">
                        {getInitials(otherUser.username)}
                      </div>
                    )
                  )}
                </div>
              )}

              {/* Message Content */}
              <div className={cn(
                'flex flex-col',
                !showAvatar && (isOwn ? 'mr-10' : 'ml-10')
              )}>
                <div
                  className={cn(
                    'px-4 py-2 rounded-lg text-sm',
                    isOwn
                      ? 'bg-primary-600 text-white rounded-br-md'
                      : 'bg-gray-100 text-gray-900 rounded-bl-md',
                    groupType === 'middle' && (isOwn ? 'rounded-tr-md' : 'rounded-tl-md')
                  )}
                >
                  {message.content}
                </div>
                
                {/* Message Time */}
                {showTime && (
                  <div className={cn(
                    'text-xs text-gray-500 mt-1',
                    isOwn ? 'text-right' : 'text-left'
                  )}>
                    {getRelativeTime(message.timestamp)}
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
      <div ref={messagesEndRef} />
    </div>
  );
};

export default MessageList;