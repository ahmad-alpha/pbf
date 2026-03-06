'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { createUser, authenticateUser, getUserByEmail } from '@/lib/userDatabase';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'player' | 'coach' | 'admin' | 'user';
}

interface AuthContextType {
  user: User | null;
  loaded: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string, role: string) => Promise<void>;
  logout: () => void;
  externalLogin: (provider: string, profile: { email: string; name: string }) => Promise<{ exists: boolean; user?: User }>;
  isRegistered: (email: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loaded, setLoaded] = useState(false);

  // Load persisted user on client mount to avoid SSR/CSR mismatch
  useEffect(() => {
    try {
      const raw = localStorage.getItem('pbf_user');
      if (raw) setUser(JSON.parse(raw) as User);
    } catch (e) {
      // ignore
    }
    setLoaded(true);
  }, []);

  // Persist user changes to localStorage
  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem('pbf_user', JSON.stringify(user));
      } else {
        localStorage.removeItem('pbf_user');
      }
    } catch (e) {
      // ignore
    }
  }, [user]);

  const login = async (email: string, password: string) => {
    if (!email || !password) {
      throw new Error('Email and password are required');
    }

    // Authenticate user with email and password
    const storedUser = authenticateUser(email, password);

    if (!storedUser) {
      throw new Error('Invalid email or password');
    }

    // Set user in context
    const user: User = {
      id: storedUser.id,
      name: storedUser.name,
      email: storedUser.email,
      role: storedUser.role as 'player' | 'coach' | 'admin' | 'user',
    };
    setUser(user);
  };

  const signup = async (name: string, email: string, password: string, role: string) => {
    if (!email || !name) {
      throw new Error('Email and name are required');
    }

    // Create new user account
    const storedUser = createUser(name, email, password || 'verified-email', role);

    // Set user in context
    const user: User = {
      id: storedUser.id,
      name: storedUser.name,
      email: storedUser.email,
      role: storedUser.role as 'player' | 'coach' | 'admin' | 'user',
    };
    setUser(user);
  };

  const logout = () => {
    setUser(null);
  };

  const isRegistered = (email: string) => {
    const { isUserRegistered } = require('@/lib/userDatabase');
    return isUserRegistered(email);
  };

  const externalLogin = async (provider: string, profile: { email: string; name: string }) => {
    // For external logins, create user if doesn't exist
    const email = profile.email;
    const { getUserByEmail, createUser } = require('@/lib/userDatabase');
    
    let storedUser = getUserByEmail(email);
    
    if (!storedUser) {
      // Create account for external login
      storedUser = createUser(profile.name, email, 'external-' + provider, 'user');
    }

    const user: User = {
      id: storedUser.id,
      name: storedUser.name,
      email: storedUser.email,
      role: storedUser.role as 'player' | 'coach' | 'admin' | 'user',
    };
    setUser(user);

    return { exists: !!getUserByEmail(email), user };
  };

  const value: AuthContextType = {
    user,
    loaded,
    isAuthenticated: !!user,
    login,
    signup,
    logout,
    externalLogin,
    isRegistered,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
