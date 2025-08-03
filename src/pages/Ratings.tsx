import React, { useState } from 'react';
import { Star, Filter, ThumbsUp, MessageCircle } from 'lucide-react';
import { useAppStore } from '../store';
import { formatDate } from '../utils';

const Ratings: React.FC = () => {
  const { user, ratings } = useAppStore();
  const [filter, setFilter] = useState('all');

  // Mock ratings data
  const mockRatings = [
    {
      id: '1',
      jobId: 'job-1',
      fromUserId: 'client-1',
      toUserId: '1',
      rating: 5,
      comment: 'Excellent work! John delivered the project on time and exceeded expectations. Highly recommended!',
      createdAt: new Date(Date.now() - 86400000),
    },
    {
      id: '2',
      jobId: 'job-2',
      fromUserId: 'client-2',
      toUserId: '1',
      rating: 4,
      comment: 'Great communication and quality work. Would work with again.',
      createdAt: new Date(Date.now() - 172800000),
    },
    {
      id: '3',
      jobId: 'job-3',
      fromUserId: 'client-3',
      toUserId: '1',
      rating: 5,
      comment: 'Outstanding freelancer! Very professional and skilled.',
      createdAt: new Date(Date.now() - 259200000),
    },
    {
      id: '4',
      jobId: 'job-4',
      fromUserId: '1',
      toUserId: 'client-4',
      rating: 4,
      comment: 'Good client, clear requirements and timely payments.',
      createdAt: new Date(Date.now() - 345600000),
    },
  ];

  const filteredRatings = mockRatings.filter(rating => {
    if (filter === 'all') return true;
    if (filter === 'received') return rating.toUserId === user?.id;
    if (filter === 'given') return rating.fromUserId === user?.id;
    return rating.rating === parseInt(filter);
  });

  const averageRating = mockRatings
    .filter(rating => rating.toUserId === user?.id)
    .reduce((sum, rating) => sum + rating.rating, 0) / 
    mockRatings.filter(rating => rating.toUserId === user?.id).length || 0;

  const ratingDistribution = {
    5: mockRatings.filter(r => r.toUserId === user?.id && r.rating === 5).length,
    4: mockRatings.filter(r => r.toUserId === user?.id && r.rating === 4).length,
    3: mockRatings.filter(r => r.toUserId === user?.id && r.rating === 3).length,
    2: mockRatings.filter(r => r.toUserId === user?.id && r.rating === 2).length,
    1: mockRatings.filter(r => r.toUserId === user?.id && r.rating === 1).length,
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Ratings & Reviews</h1>
          <p className="text-gray-600 mt-2">View and manage your ratings and reviews</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Rating Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="text-center mb-6">
                <div className="flex items-center justify-center space-x-1 mb-2">
                  {renderStars(Math.round(averageRating))}
                </div>
                <p className="text-3xl font-bold text-gray-900">{averageRating.toFixed(1)}</p>
                <p className="text-sm text-gray-600">
                  {mockRatings.filter(r => r.toUserId === user?.id).length} reviews
                </p>
              </div>

              {/* Rating Distribution */}
              <div className="space-y-3">
                {[5, 4, 3, 2, 1].map((stars) => (
                  <div key={stars} className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1 w-16">
                      <span className="text-sm text-gray-600">{stars}</span>
                      <Star className="h-3 w-3 text-yellow-400 fill-current" />
                    </div>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-yellow-400 h-2 rounded-full"
                        style={{
                          width: `${(ratingDistribution[stars as keyof typeof ratingDistribution] / 
                            Math.max(...Object.values(ratingDistribution))) * 100}%`
                        }}
                      />
                    </div>
                    <span className="text-sm text-gray-600 w-8 text-right">
                      {ratingDistribution[stars as keyof typeof ratingDistribution]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Ratings List */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                <h3 className="text-lg font-medium text-gray-900">Reviews</h3>
                <div className="flex items-center space-x-2">
                  <Filter className="h-4 w-4 text-gray-400" />
                  <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    className="border border-gray-300 rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="all">All Reviews</option>
                    <option value="received">Received</option>
                    <option value="given">Given</option>
                    <option value="5">5 Stars</option>
                    <option value="4">4 Stars</option>
                    <option value="3">3 Stars</option>
                    <option value="2">2 Stars</option>
                    <option value="1">1 Star</option>
                  </select>
                </div>
              </div>
              
              <div className="divide-y divide-gray-200">
                {filteredRatings.map((rating) => (
                  <div key={rating.id} className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center">
                          <span className="text-white font-medium text-sm">
                            {rating.fromUserId === user?.id ? 'You' : 'C'}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <h4 className="text-sm font-medium text-gray-900">
                              {rating.fromUserId === user?.id ? 'You' : 'Client'}
                            </h4>
                            <span className="text-xs text-gray-500">
                              {rating.fromUserId === user?.id ? 'gave' : 'received'} a review
                            </span>
                          </div>
                          <div className="flex items-center space-x-1">
                            {renderStars(rating.rating)}
                          </div>
                        </div>
                        
                        <p className="text-sm text-gray-900 mb-2">{rating.comment}</p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4 text-xs text-gray-500">
                            <span>{formatDate(rating.createdAt)}</span>
                            <span>Job #{rating.jobId}</span>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <button className="flex items-center space-x-1 text-xs text-gray-500 hover:text-gray-700">
                              <ThumbsUp className="h-3 w-3" />
                              <span>Helpful</span>
                            </button>
                            <button className="flex items-center space-x-1 text-xs text-gray-500 hover:text-gray-700">
                              <MessageCircle className="h-3 w-3" />
                              <span>Reply</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {filteredRatings.length === 0 && (
                <div className="p-12 text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Star className="h-8 w-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No reviews found</h3>
                  <p className="text-gray-500">
                    {filter === 'all' ? 'You haven\'t received any reviews yet.' : 
                     `No ${filter} reviews found.`}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ratings;