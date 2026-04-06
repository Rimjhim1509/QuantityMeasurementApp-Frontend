/**
 * OAuth2CallbackPage.jsx
 *
 * Handles the redirect after OAuth2 login.
 * Reads ?token= from the URL query string (set by the backend after
 * successful OAuth2 authentication), stores the token, derives the
 * user profile from the JWT payload, and navigates to /dashboard.
 *
 * Note: The backend OAuthAuthenticationSuccessHandler currently writes
 * JSON directly to the response instead of redirecting here.
 * For this page to work, the backend success handler should be updated
 * to redirect to: <frontend-url>/oauth2/callback?token=<jwt>
 */
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { setToken } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function OAuth2CallbackPage() {
  const navigate = useNavigate();
  const { setProfileFromToken } = useAuth();
  const toast = useToast();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('token');
    const error = params.get('error');

    if (error) {
      toast.show(decodeURIComponent(error), 'error');
      navigate('/login', { replace: true });
      return;
    }

    if (!token) {
      toast.show('Authentication failed. No token received.', 'error');
      navigate('/login', { replace: true });
      return;
    }

    // Store token and derive profile from JWT payload (no /auth/me API call needed)
    setToken(token);
    setProfileFromToken(token);
    toast.show('Login successful!', 'success');
    navigate('/dashboard', { replace: true });

  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      gap: '12px'
    }}>
      <div style={{
        width: '32px',
        height: '32px',
        border: '3px solid #e5e7eb',
        borderTop: '3px solid #6366f1',
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite'
      }} />
      <p style={{ color: '#6b7280', fontSize: '14px' }}>Completing sign-in…</p>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
