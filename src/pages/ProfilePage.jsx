/**
 * ProfilePage.jsx
 *
 * Simplified — shows account info decoded from the stored JWT.
 *
 * Removed features (no corresponding backend endpoints):
 *   - GET /auth/me   → getProfile()   does not exist
 *   - PUT /auth/resetPassword  → resetPassword() does not exist
 *
 * The JWT subject ("sub") is the user's email.
 */
import React from 'react';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';

export default function ProfilePage() {
  const { profile } = useAuth();

  const email = profile?.email || '—';
  const avatarLetter = email.charAt(0).toUpperCase();

  return (
    <>
      <Navbar />
      <main className="profile-page">
        <div className="profile-card">
          <div className="profile-header">
            <div className="profile-avatar">{avatarLetter}</div>
            <div className="profile-info">
              <h2>{email}</h2>
              <p>Logged-in account</p>
              <div className="profile-role">USER</div>
            </div>
          </div>

          <hr className="profile-divider" />

          <h3 className="profile-section-title">Account Details</h3>
          <p className="profile-section-desc">
            Your account is secured with a JWT-based session.
          </p>

          <div className="profile-field" style={{ marginTop: '1rem' }}>
            <label style={{ fontWeight: 600, fontSize: '.85rem', color: 'var(--text-muted)' }}>
              Email Address
            </label>
            <div className="field-input" style={{
              background: 'var(--bg)',
              color: 'var(--text-muted)',
              cursor: 'default',
              marginTop: '.35rem',
              padding: '.6rem .9rem',
              borderRadius: '8px',
              border: '1.5px solid var(--border)',
              fontSize: '.95rem',
            }}>
              {email}
            </div>
          </div>

          <p style={{ marginTop: '1.5rem', fontSize: '.8rem', color: 'var(--text-muted)' }}>
            To change your password or update account details, please contact support.
          </p>
        </div>
      </main>
    </>
  );
}
