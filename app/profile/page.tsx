'use client';

import { useAuth } from '../contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';
import MobileMenu from '../components/MobileMenu';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const router = useRouter();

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

  const maskCardNumber = (cardNumber: string) => {
    return cardNumber.replace(/(\d{4})\s(\d{4})\s(\d{4})\s(\d{4})/, '**** **** **** $4');
  };

  const maskSIN = (sin: string) => {
    return sin.replace(/(\d{3})\s(\d{3})\s(\d{3})/, '*** *** $3');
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
                <p className="text-blue-200 text-xs sm:text-sm">Account Profile</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {/* Desktop Navigation */}
              <div className="hidden sm:flex items-center space-x-4">
                <Link href="/dashboard" className="text-blue-200 hover:text-white text-sm transition-colors">
                  Dashboard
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
                <MobileMenu currentPage="profile" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          {/* Personal Information */}
          <div className="bmo-card p-4 sm:p-6">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4 sm:mb-6 flex items-center">
              <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              Personal Information
            </h2>
            <div className="space-y-3 sm:space-y-4">
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700">Full Name</label>
                <p className="mt-1 text-xs sm:text-sm text-gray-900 bg-gray-50 p-2 sm:p-3 rounded">{user.personalInfo.fullName}</p>
              </div>
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700">Date of Birth</label>
                <p className="mt-1 text-xs sm:text-sm text-gray-900 bg-gray-50 p-2 sm:p-3 rounded">
                  {new Date(user.personalInfo.dateOfBirth).toLocaleDateString('en-CA')}
                </p>
              </div>
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700">Social Insurance Number</label>
                <p className="mt-1 text-xs sm:text-sm text-gray-900 bg-gray-50 p-2 sm:p-3 rounded">{maskSIN(user.personalInfo.sin)}</p>
              </div>
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700">Client Number</label>
                <p className="mt-1 text-xs sm:text-sm text-gray-900 bg-gray-50 p-2 sm:p-3 rounded">{user.personalInfo.clientNumber}</p>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bmo-card p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
              <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Contact Information
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Email Address</label>
                <p className="mt-1 text-sm text-gray-900 bg-gray-50 p-2 rounded">{user.contactInfo.email}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                <p className="mt-1 text-sm text-gray-900 bg-gray-50 p-2 rounded">{user.contactInfo.phone}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Mailing Address</label>
                <div className="mt-1 text-sm text-gray-900 bg-gray-50 p-2 rounded">
                  <p>{user.contactInfo.address.street}</p>
                  <p>{user.contactInfo.address.city}, {user.contactInfo.address.province} {user.contactInfo.address.postalCode}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Account Details */}
          <div className="bmo-card p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
              <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              Account Details
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Bank Name</label>
                <p className="mt-1 text-sm text-gray-900 bg-gray-50 p-2 rounded">{user.accountInfo.bankName}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Branch Number</label>
                <p className="mt-1 text-sm text-gray-900 bg-gray-50 p-2 rounded">{user.accountInfo.branchNumber}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Institution Number</label>
                <p className="mt-1 text-sm text-gray-900 bg-gray-50 p-2 rounded">{user.accountInfo.institutionNumber}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Account Number</label>
                <p className="mt-1 text-sm text-gray-900 bg-gray-50 p-2 rounded">****-****-{user.accountInfo.accountNumber.slice(-4)}</p>
              </div>
            </div>
          </div>

          {/* Card Information */}
          <div className="bmo-card p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
              <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
              Payment Card
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Card Type</label>
                <p className="mt-1 text-sm text-gray-900 bg-gray-50 p-2 rounded">{user.cardDetails.cardType}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Cardholder Name</label>
                <p className="mt-1 text-sm text-gray-900 bg-gray-50 p-2 rounded">{user.cardDetails.cardholderName}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Card Number</label>
                <p className="mt-1 text-sm text-gray-900 bg-gray-50 p-2 rounded">{maskCardNumber(user.cardDetails.cardNumber)}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Expiry Date</label>
                  <p className="mt-1 text-sm text-gray-900 bg-gray-50 p-2 rounded">{user.cardDetails.expiryDate}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">CVV</label>
                  <p className="mt-1 text-sm text-gray-900 bg-gray-50 p-2 rounded">***</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Security Notice */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex">
            <svg className="w-5 h-5 text-blue-600 mt-0.5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <div>
              <h3 className="text-sm font-medium text-blue-800">Security Information</h3>
              <p className="mt-1 text-sm text-blue-700">
                Your personal information is protected with bank-level security. Sensitive data like your SIN and card details are masked for your protection.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
