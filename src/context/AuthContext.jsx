import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import * as api from '../lib/api';
import { TOKEN_KEY } from '../utils/constants';

// ============================================================
// AuthContext — manages user authentication state
// Handles login, signup, logout, and token persistence
// ============================================================

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // true while checking existing session
  const [error, setError] = useState('');

  // On mount, check if there's a stored token and validate it
  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      setLoading(false);
      return;
    }

    // Validate token by fetching user info
    api.getMe()
      .then((data) => {
        setUser(data.user);
      })
      .catch(() => {
        // Token invalid or expired — clear it
        localStorage.removeItem(TOKEN_KEY);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  /** Sign up a new user */
  const signup = useCallback(async ({ name, email, password }) => {
    setError('');
    try {
      const data = await api.signup({ name, email, password });
      localStorage.setItem(TOKEN_KEY, data.token);
      setUser(data.user);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  /** Log in an existing user */
  const login = useCallback(async ({ email, password }) => {
    setError('');
    try {
      const data = await api.login({ email, password });
      localStorage.setItem(TOKEN_KEY, data.token);
      setUser(data.user);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  /** Log out */
  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  }, []);

  const value = {
    user,
    loading,
    error,
    setError,
    signup,
    login,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/** Convenience hook to consume auth context */
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an <AuthProvider>');
  }
  return ctx;
}
