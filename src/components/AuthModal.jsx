import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { closeLoginModal, startLogin, loginSuccess, loginFailure } from '../redux/authSlice';
import { Mail, Send, X, ShieldAlert } from 'lucide-react';

export default function AuthModal() {
  const dispatch = useDispatch();
  const { loginModalOpen, loading, error } = useSelector((state) => state.auth);
  const theme = useSelector((state) => state.theme.current);
  const [telegramPhone, setTelegramPhone] = useState('');
  const [showTelegramInput, setShowTelegramInput] = useState(false);

  if (!loginModalOpen) return null;

  const handleGmailSignIn = () => {
    dispatch(startLogin());
    
    // Simulate Gmail Google sign in popup progress
    setTimeout(() => {
      dispatch(loginSuccess({
        name: "Admin Developer",
        email: "admin.portfolio@gmail.com",
        provider: "google"
      }));
    }, 2000);
  };

  const handleTelegramSignInTrigger = () => {
    setShowTelegramInput(true);
  };

  const handleTelegramSubmit = (e) => {
    e.preventDefault();
    if (!telegramPhone) return;

    dispatch(startLogin());
    
    // Simulate Telegram authentication token check
    setTimeout(() => {
      dispatch(loginSuccess({
        name: "Telegram Admin",
        email: "@admin_tg_user",
        provider: "telegram"
      }));
    }, 2200);
  };

  return (
    <div className="modal-overlay" onClick={() => dispatch(closeLoginModal())}>
      <div 
        className="card modal-content" 
        onClick={(e) => e.stopPropagation()}
        style={{ border: theme === 'cyberpunk' ? '2px solid var(--accent)' : '1px solid var(--border-color)' }}
      >
        <button 
          onClick={() => dispatch(closeLoginModal())} 
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            background: 'none',
            border: 'none',
            color: 'var(--text-secondary)',
            cursor: 'pointer'
          }}
        >
          <X size={18} />
        </button>

        <h3 className="modal-title cyber-glitch-text" data-text="Admin Security Access">
          Admin Security Access
        </h3>
        
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
          Unlock live content editing dashboard by signing in.
        </p>

        {loading ? (
          <div style={{ padding: '20px 0' }}>
            <div className="loader"></div>
            <p style={{ fontSize: '0.9rem', color: 'var(--accent)', marginTop: '10px' }}>
              Simulating Secure Authentication...
            </p>
          </div>
        ) : error ? (
          <div style={{ color: '#ef4444', display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center' }}>
            <ShieldAlert size={36} />
            <p>{error}</p>
            <button className="btn btn-secondary btn-sm" onClick={() => dispatch(closeLoginModal())}>Retry</button>
          </div>
        ) : (
          <div className="auth-providers">
            {!showTelegramInput ? (
              <>
                <button className="auth-btn auth-btn-google" onClick={handleGmailSignIn}>
                  <Mail size={18} color="#db4437" />
                  <span>Sign In with Gmail / Google</span>
                </button>
                <button className="auth-btn auth-btn-telegram" onClick={handleTelegramSignInTrigger}>
                  <Send size={18} color="#0088cc" />
                  <span>Sign In with Telegram</span>
                </button>
              </>
            ) : (
              <form onSubmit={handleTelegramSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', textAlign: 'left' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                    Enter Telegram Number / Username
                  </label>
                  <input
                    type="text"
                    className="input"
                    placeholder="+1 (555) 019-2834 or @username"
                    value={telegramPhone}
                    onChange={(e) => setTelegramPhone(e.target.value)}
                    required
                    autoFocus
                  />
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button type="button" className="btn btn-secondary btn-sm" style={{ flex: 1 }} onClick={() => setShowTelegramInput(false)}>
                    Back
                  </button>
                  <button type="submit" className="btn btn-primary btn-sm" style={{ flex: 2 }}>
                    Send Login Code
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
