import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  AUTH_STORAGE_EVENT,
  DEMO_USER_CREDENTIALS,
  getStoredSession,
  signInUser,
  signOutUser,
  signUpUser
} from '../utils/authStore';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredSession());

  const syncSession = useCallback(() => {
    setUser(getStoredSession());
  }, []);

  useEffect(() => {
    window.addEventListener(AUTH_STORAGE_EVENT, syncSession);
    window.addEventListener('storage', syncSession);
    return () => {
      window.removeEventListener(AUTH_STORAGE_EVENT, syncSession);
      window.removeEventListener('storage', syncSession);
    };
  }, [syncSession]);

  const signIn = useCallback((email, password, remember = true) => {
    const result = signInUser(email, password, remember);
    if (result.ok) setUser(result.user);
    return result;
  }, []);

  const signUp = useCallback((payload) => {
    const result = signUpUser(payload);
    if (result.ok) setUser(result.user);
    return result;
  }, []);

  const signOut = useCallback(() => {
    signOutUser();
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        signIn,
        signUp,
        signOut,
        demoCredentials: DEMO_USER_CREDENTIALS
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return ctx;
}
