'use client';

import { useAuth } from '../contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import MobileMenu from '../components/MobileMenu';

export default function Dashboard() {
  const { user, logout, addTransaction } = useAuth();
  const router = useRouter();
  const [showDepositModal, setShowDepositModal] = useState(false);
  const [depositAmount, setDepositAmount] = useState('');

  useEffect(() => {
    if (!user) {
      router.push('/login');
    }
  }, [user, router]);

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 flex items-center justify-center">
        <div className="text-white text-lg">Loading...</div>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const handleDeposit = () => {
    const amount = parseFloat(depositAmount);
    if (amount > 0) {
      addTransaction({
        date: new Date().toISOString().split('T')[0],
        type: 'deposit',
        amount: amount,
        description: `Deposit - $${amount.toFixed(2)} CAD`
      });
      setDepositAmount('');
      setShowDepositModal(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD'
    }).format(amount);
  };

  const formatAccountNumber = (accountNumber: string) => {
    return `****-****-${accountNumber.slice(-4)}`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-blue-900 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center py-4 space-y-2 sm:space-y-0">
            <div className="flex items-center space-x-3 sm:space-x-4">
              <div className="h-8 w-8 sm:h-10 sm:w-10 bg-white rounded-full flex items-center justify-center">
                <span className="text-sm sm:text-lg font-bold text-blue-900">BMO</span>
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-bold">Bank of Montreal</h1>
                <p className="text-blue-200 text-xs sm:text-sm">Online Banking</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {/* Desktop Navigation */}
              <div className="hidden sm:flex items-center space-x-4">
                <Link href="/profile" className="text-blue-200 hover:text-white text-sm transition-colors">
                  Profile
                </Link>
                <span className="text-sm">Welcome, {user.personalInfo.fullName.split(' ')[0]}</span>
                <button
                  onClick={handleLogout}
                  className="bg-blue-800 hover:bg-blue-700 px-4 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Logout
                </button>
              </div>

              {/* Mobile Navigation */}
              <div className="sm:hidden flex items-center space-x-3">
                <span className="text-xs text-blue-200">Welcome, {user.personalInfo.fullName.split(' ')[0]}</span>
                <MobileMenu currentPage="dashboard" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        {/* Account Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {/* Balance Card */}
          <div className="bmo-card p-4 sm:p-6 md:col-span-2 lg:col-span-1">
            <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">Account Balance</h2>
            <p className="balance-display text-2xl sm:text-3xl">{formatCurrency(user.accountInfo.balance)}</p>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              Account: {formatAccountNumber(user.accountInfo.accountNumber)}
            </p>
          </div>

          {/* Quick Actions */}
          <div className="bmo-card p-4 sm:p-6">
            <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">Quick Actions</h2>
            <div className="space-y-2 sm:space-y-3">
              <button
                onClick={() => setShowDepositModal(true)}
                className="w-full bmo-button-primary text-sm sm:text-base py-2 sm:py-2.5"
              >
                Make Deposit
              </button>
              <button className="w-full bmo-button-secondary text-sm sm:text-base py-2 sm:py-2.5">
                Transfer Funds
              </button>
              <button className="w-full bmo-button-secondary text-sm sm:text-base py-2 sm:py-2.5">
                Pay Bills
              </button>
            </div>
          </div>

          {/* Account Info */}
          <div className="bmo-card p-4 sm:p-6">
            <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">Account Information</h2>
            <div className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Bank:</span>
                <span className="font-medium text-right">{user.accountInfo.bankName}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Branch:</span>
                <span className="font-medium">{user.accountInfo.branchNumber}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Institution:</span>
                <span className="font-medium">{user.accountInfo.institutionNumber}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bmo-card">
          <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200">
            <h2 className="text-base sm:text-lg font-semibold text-gray-900">Recent Transactions</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Description
                  </th>
                  <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">
                    Balance
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {user.transactions.map((transaction) => (
                  <tr key={transaction.id} className="hover:bg-gray-50">
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm text-gray-900">
                      {new Date(transaction.date).toLocaleDateString('en-CA')}
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-gray-900">
                      <div className="truncate max-w-32 sm:max-w-none">{transaction.description}</div>
                    </td>
                    <td className={`px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm font-medium ${
                      transaction.type === 'deposit' ? 'transaction-positive' : 'transaction-negative'
                    }`}>
                      {transaction.type === 'deposit' ? '+' : '-'}{formatCurrency(transaction.amount)}
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm text-gray-900 hidden sm:table-cell">
                      {formatCurrency(transaction.balance)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Deposit Modal */}
      {showDepositModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-4 sm:p-6 w-full max-w-sm sm:max-w-md">
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">Make a Deposit</h3>
            <div className="mb-4 sm:mb-6">
              <label htmlFor="amount" className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                Amount (CAD)
              </label>
              <input
                type="number"
                id="amount"
                value={depositAmount}
                onChange={(e) => setDepositAmount(e.target.value)}
                className="bmo-input"
                placeholder="0.00"
                min="0"
                step="0.01"
              />
            </div>
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
              <button
                onClick={handleDeposit}
                className="flex-1 bmo-button-primary text-sm sm:text-base"
              >
                Deposit
              </button>
              <button
                onClick={() => {
                  setShowDepositModal(false);
                  setDepositAmount('');
                }}
                className="flex-1 bmo-button-secondary text-sm sm:text-base"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
