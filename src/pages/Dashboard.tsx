import React, { useEffect, useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Users, 
  Briefcase, 
  MessageCircle,
  Star,
  Calendar,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { useAppStore } from '../store';
import { formatCurrency, formatDate } from '../utils';
import { Job, Payment, Rating } from '../types';

const Dashboard: React.FC = () => {
  const { user, jobs, payments, ratings } = useAppStore();
  const [stats, setStats] = useState({
    totalEarnings: 0,
    totalJobs: 0,
    activeJobs: 0,
    completedJobs: 0,
    averageRating: 0,
    totalMessages: 0,
  });

  useEffect(() => {
    // Calculate statistics
    const userJobs = jobs.filter(job => 
      user?.userType === 'freelancer' 
        ? job.freelancerId === user.id 
        : job.clientId === user?.id
    );

    const userPayments = payments.filter(payment => 
      payment.toUserId === user?.id || payment.fromUserId === user?.id
    );

    const userRatings = ratings.filter(rating => 
      rating.toUserId === user?.id
    );

    const totalEarnings = userPayments
      .filter(payment => payment.toUserId === user?.id && payment.status === 'completed')
      .reduce((sum, payment) => sum + payment.amount, 0);

    const averageRating = userRatings.length > 0 
      ? userRatings.reduce((sum, rating) => sum + rating.rating, 0) / userRatings.length 
      : 0;

    setStats({
      totalEarnings,
      totalJobs: userJobs.length,
      activeJobs: userJobs.filter(job => job.status === 'in-progress').length,
      completedJobs: userJobs.filter(job => job.status === 'completed').length,
      averageRating,
      totalMessages: 0, // This would come from chat data
    });
  }, [user, jobs, payments, ratings]);

  const recentJobs = jobs
    .filter(job => 
      user?.userType === 'freelancer' 
        ? job.freelancerId === user.id 
        : job.clientId === user?.id
    )
    .slice(0, 5);

  const recentPayments = payments
    .filter(payment => payment.toUserId === user?.id || payment.fromUserId === user?.id)
    .slice(0, 5);

  const statCards = [
    {
      title: 'Total Earnings',
      value: formatCurrency(stats.totalEarnings),
      change: '+12.5%',
      changeType: 'positive' as const,
      icon: DollarSign,
      color: 'bg-green-500',
    },
    {
      title: 'Active Jobs',
      value: stats.activeJobs.toString(),
      change: '+2',
      changeType: 'positive' as const,
      icon: Briefcase,
      color: 'bg-blue-500',
    },
    {
      title: 'Completed Jobs',
      value: stats.completedJobs.toString(),
      change: '+5',
      changeType: 'positive' as const,
      icon: TrendingUp,
      color: 'bg-purple-500',
    },
    {
      title: 'Average Rating',
      value: stats.averageRating.toFixed(1),
      change: '+0.2',
      changeType: 'positive' as const,
      icon: Star,
      color: 'bg-yellow-500',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">
            Welcome back, {user?.username}! Here's what's happening with your freelance work.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-lg ${stat.color}`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="flex items-center mt-4">
                  {stat.changeType === 'positive' ? (
                    <ArrowUpRight className="h-4 w-4 text-green-500" />
                  ) : (
                    <ArrowDownRight className="h-4 w-4 text-red-500" />
                  )}
                  <span className={`text-sm font-medium ml-1 ${
                    stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.change}
                  </span>
                  <span className="text-sm text-gray-500 ml-2">from last month</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Jobs */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Recent Jobs</h3>
            </div>
            <div className="p-6">
              {recentJobs.length > 0 ? (
                <div className="space-y-4">
                  {recentJobs.map((job) => (
                    <div key={job.id} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                          <Briefcase className="h-5 w-5 text-primary-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{job.title}</p>
                          <p className="text-xs text-gray-500">{formatDate(job.createdAt)}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">
                          {formatCurrency(job.budget, job.currency)}
                        </p>
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          job.status === 'completed' ? 'bg-green-100 text-green-800' :
                          job.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {job.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Briefcase className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">No recent jobs</p>
                </div>
              )}
            </div>
          </div>

          {/* Recent Payments */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Recent Payments</h3>
            </div>
            <div className="p-6">
              {recentPayments.length > 0 ? (
                <div className="space-y-4">
                  {recentPayments.map((payment) => (
                    <div key={payment.id} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                          <DollarSign className="h-5 w-5 text-green-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {payment.toUserId === user?.id ? 'Received' : 'Sent'}
                          </p>
                          <p className="text-xs text-gray-500">{formatDate(payment.createdAt)}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`text-sm font-medium ${
                          payment.toUserId === user?.id ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {payment.toUserId === user?.id ? '+' : '-'}
                          {formatCurrency(payment.amount, payment.currency)}
                        </p>
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          payment.status === 'completed' ? 'bg-green-100 text-green-800' :
                          payment.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {payment.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <DollarSign className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">No recent payments</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;