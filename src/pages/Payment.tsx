import React, { useState } from 'react';
import { DollarSign, CreditCard, Wallet, ArrowUpRight, ArrowDownRight, Filter } from 'lucide-react';
import { useAppStore } from '../store';
import { formatCurrency, formatDate } from '../utils';
import Button from '../components/shared/Button';
import Input from '../components/shared/Input';

const Payment: React.FC = () => {
  const { user, payments } = useAppStore();
  const [filter, setFilter] = useState('all');
  const [showNewPayment, setShowNewPayment] = useState(false);

  // Mock payment data
  const mockPayments = [
    {
      id: '1',
      jobId: 'job-1',
      amount: 1500,
      currency: 'USD',
      status: 'completed',
      fromUserId: 'client-1',
      toUserId: '1',
      createdAt: new Date(Date.now() - 86400000),
      completedAt: new Date(Date.now() - 86400000),
    },
    {
      id: '2',
      jobId: 'job-2',
      amount: 800,
      currency: 'USD',
      status: 'pending',
      fromUserId: '1',
      toUserId: 'client-2',
      createdAt: new Date(Date.now() - 172800000),
    },
    {
      id: '3',
      jobId: 'job-3',
      amount: 2200,
      currency: 'USD',
      status: 'completed',
      fromUserId: 'client-3',
      toUserId: '1',
      createdAt: new Date(Date.now() - 259200000),
      completedAt: new Date(Date.now() - 259200000),
    },
  ];

  const filteredPayments = mockPayments.filter(payment => {
    if (filter === 'all') return true;
    if (filter === 'received') return payment.toUserId === user?.id;
    if (filter === 'sent') return payment.fromUserId === user?.id;
    return payment.status === filter;
  });

  const totalReceived = mockPayments
    .filter(p => p.toUserId === user?.id && p.status === 'completed')
    .reduce((sum, p) => sum + p.amount, 0);

  const totalSent = mockPayments
    .filter(p => p.fromUserId === user?.id && p.status === 'completed')
    .reduce((sum, p) => sum + p.amount, 0);

  const pendingAmount = mockPayments
    .filter(p => p.toUserId === user?.id && p.status === 'pending')
    .reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Payments</h1>
          <p className="text-gray-600 mt-2">Manage your payments and transactions</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Received</p>
                <p className="text-2xl font-bold text-green-600">{formatCurrency(totalReceived)}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-lg">
                <ArrowDownRight className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Sent</p>
                <p className="text-2xl font-bold text-red-600">{formatCurrency(totalSent)}</p>
              </div>
              <div className="p-3 bg-red-100 rounded-lg">
                <ArrowUpRight className="h-6 w-6 text-red-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{formatCurrency(pendingAmount)}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-lg">
                <Wallet className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-4">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">All Transactions</option>
              <option value="received">Received</option>
              <option value="sent">Sent</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <Button onClick={() => setShowNewPayment(true)}>
            <DollarSign className="h-4 w-4 mr-2" />
            New Payment
          </Button>
        </div>

        {/* Payments List */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Payment History</h3>
          </div>
          
          <div className="divide-y divide-gray-200">
            {filteredPayments.map((payment) => (
              <div key={payment.id} className="px-6 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      payment.toUserId === user?.id ? 'bg-green-100' : 'bg-red-100'
                    }`}>
                      {payment.toUserId === user?.id ? (
                        <ArrowDownRight className="h-5 w-5 text-green-600" />
                      ) : (
                        <ArrowUpRight className="h-5 w-5 text-red-600" />
                      )}
                    </div>
                    
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {payment.toUserId === user?.id ? 'Received' : 'Sent'} Payment
                      </p>
                      <p className="text-xs text-gray-500">
                        Job #{payment.jobId} • {formatDate(payment.createdAt)}
                      </p>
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
              </div>
            ))}
          </div>
        </div>

        {/* New Payment Modal */}
        {showNewPayment && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
              <h3 className="text-lg font-medium text-gray-900 mb-4">New Payment</h3>
              
              <form className="space-y-4">
                <Input
                  label="Amount"
                  type="number"
                  placeholder="0.00"
                  leftIcon={<DollarSign className="h-4 w-4" />}
                />
                
                <Input
                  label="Recipient"
                  type="text"
                  placeholder="Enter recipient username or email"
                />
                
                <Input
                  label="Job ID (Optional)"
                  type="text"
                  placeholder="Job reference"
                />
                
                <div className="flex space-x-3 pt-4">
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => setShowNewPayment(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button className="flex-1">
                    Send Payment
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Payment;