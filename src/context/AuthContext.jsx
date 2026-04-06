/**
 * AuthContext.jsx
 *
 * Profile is derived from the stored JWT (client-side decode).
 * The backend has no /auth/me endpoint, so we never make a network call
 * to populate the profile — we rely entirely on the token payload.
 *
 * The JWT subject ("sub") is the user's email.
 * After signup the user is redirected to login, so token + profile are
 * always set together (login or OAuth2 callback).
 */
import React, { createContext, useContext, useState, useEffect } from 'react';
import { getToken, clearToken, decodeToken } from '../api/client';

const AuthContext = createContext(null);

function profileFromToken(token) {
  const payload = decodeToken(token);
  if (!payload) return null;
  return { email: payload.sub };
}

export function AuthProvider({ children }) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getToken();
    if (token) {
      const p = profileFromToken(token);
      setProfile(p);
    }
    setLoading(false);
  }, []);

  function logout() {
    clearToken();
    setProfile(null);
  }

  /**
   * Called after login / OAuth2 callback to populate the profile
   * without making an API call.
   */
  function setProfileFromToken(token) {
    setProfile(profileFromToken(token));
  }

  return (
    <AuthContext.Provider value={{ profile, loading, logout, setProfile, setProfileFromToken }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
