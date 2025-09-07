'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  personalInfo: {
    fullName: string;
    dateOfBirth: string;
    sin: string;
    clientNumber: string;
  };
  contactInfo: {
    email: string;
    phone: string;
    address: {
      street: string;
      city: string;
      province: string;
      postalCode: string;
    };
  };
  accountInfo: {
    bankName: string;
    branchNumber: string;
    institutionNumber: string;
    accountNumber: string;
    balance: number;
    currency: string;
  };
  credentials: {
    username: string;
    password: string;
  };
  cardDetails: {
    cardType: string;
    cardholderName: string;
    cardNumber: string;
    expiryDate: string;
    cvv: string;
  };
  transactions: Array<{
    id: string;
    date: string;
    type: string;
    amount: number;
    description: string;
    balance: number;
  }>;
}

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
  updateBalance: (newBalance: number) => void;
  addTransaction: (transaction: Omit<User['transactions'][0], 'id' | 'balance'>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in (from localStorage)
    const savedUser = localStorage.getItem('bankUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (username: string, password: string): Promise<boolean> => {
    try {
      // In a real app, this would be an API call
      // For now, we'll load from our JSON file
      const response = await fetch('/data/users.json');
      const data = await response.json();
      
      const foundUser = data.users.find((u: User) => 
        u.credentials.username === username && u.credentials.password === password
      );

      if (foundUser) {
        setUser(foundUser);
        localStorage.setItem('bankUser', JSON.stringify(foundUser));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('bankUser');
  };

  const updateBalance = (newBalance: number) => {
    if (user) {
      const updatedUser = {
        ...user,
        accountInfo: {
          ...user.accountInfo,
          balance: newBalance
        }
      };
      setUser(updatedUser);
      localStorage.setItem('bankUser', JSON.stringify(updatedUser));
    }
  };

  const addTransaction = (transaction: Omit<User['transactions'][0], 'id' | 'balance'>) => {
    if (user) {
      const newTransaction = {
        ...transaction,
        id: `TXN-${Date.now()}`,
        balance: user.accountInfo.balance + (transaction.type === 'deposit' ? transaction.amount : -transaction.amount)
      };

      const updatedUser = {
        ...user,
        accountInfo: {
          ...user.accountInfo,
          balance: newTransaction.balance
        },
        transactions: [newTransaction, ...user.transactions]
      };

      setUser(updatedUser);
      localStorage.setItem('bankUser', JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      logout,
      isLoading,
      updateBalance,
      addTransaction
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
