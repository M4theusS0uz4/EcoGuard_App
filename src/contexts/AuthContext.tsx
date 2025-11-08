import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { jwtDecode } from 'jwt-decode';
import api from '../services/api';
import { authService } from '../services/auth';
import { DecodedToken, AuthContextData } from '../types/auth';

interface AuthProviderProps {
  children: ReactNode;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<DecodedToken | null>(null);
  const [loading, setLoading] = useState(true);

  async function signIn(email: string, password: string) {
    const { data } = await api.post('/auth/login', { email, password });
    const token = data.token;
    await authService.saveToken(token);
    const decoded = jwtDecode<DecodedToken>(token);
    setUser(decoded);
  }

  async function signOut() {
    await authService.removeToken();
    setUser(null);
  }

  useEffect(() => {
    async function loadUser() {
      const token = await authService.getToken();
      if (token) {
        const decoded = jwtDecode<DecodedToken>(token);
        setUser(decoded);
      }
      setLoading(false);
    }
    loadUser();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextData {
  return useContext(AuthContext);
}
