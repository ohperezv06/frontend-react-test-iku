import React, { useEffect, useState } from 'react';
import { loginMock } from '../services/auth.mock';
import { AuthContext } from './AuthContext';
import type { AuthContextType } from '../types/auth';
import { AUTH_TOKEN_KEY, AUTH_EMAIL_KEY } from '../constants/auth';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(AUTH_TOKEN_KEY));
  const [userEmail, setUserEmail] = useState<string | null>(() => localStorage.getItem(AUTH_EMAIL_KEY));

  useEffect(() => {
    if (token) localStorage.setItem(AUTH_TOKEN_KEY, token);
    else localStorage.removeItem(AUTH_TOKEN_KEY);

    if (userEmail) localStorage.setItem(AUTH_EMAIL_KEY, userEmail);
    else localStorage.removeItem(AUTH_EMAIL_KEY);
  }, [token, userEmail]);

  const login = async (email: string, password: string) => {
    const res = await loginMock(email, password);
    setToken(res.token);
    setUserEmail(res.user.email);
  };

  const logout = () => {
    setToken(null);
    setUserEmail(null);
  };

  const value: AuthContextType = {
    token,
    userEmail,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
