import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { apiRequest, SESSION_EXPIRED_EVENT, TOKEN_STORAGE_KEY } from './api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => sessionStorage.getItem(TOKEN_STORAGE_KEY));

  const signOut = useCallback(() => {
    sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken(null);
  }, []);

  useEffect(() => {
    window.addEventListener(SESSION_EXPIRED_EVENT, signOut);
    return () => window.removeEventListener(SESSION_EXPIRED_EVENT, signOut);
  }, [signOut]);

  const signIn = useCallback(async (login, password) => {
    const result = await apiRequest('/auth/login', {
      method: 'POST',
      body: { login_usuario: login, senha_usuario: password },
      requireAuth: false,
    });

    if (!result || typeof result.token !== 'string' || !result.token) {
      throw new Error('A API não retornou um token de acesso válido.');
    }

    sessionStorage.setItem(TOKEN_STORAGE_KEY, result.token);
    setToken(result.token);
  }, []);

  return (
    <AuthContext.Provider value={{ isAuthenticated: Boolean(token), signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth deve ser usado dentro de AuthProvider.');
  }

  return context;
}
