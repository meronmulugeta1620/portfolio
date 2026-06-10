import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateProfile } from '../redux/portfolioSlice';
import { MapPin, Mail, Send, Edit, Save, Check } from 'lucide-react';

const Github = ({ size = 18, ...props }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);


export default function HeroSection() {
  const dispatch = useDispatch();
  const profile = useSelector((state) => state.portfolio.profile);
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const theme = useSelector((state) => state.theme.current);
  
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ ...profile });
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = () => {
    dispatch(updateProfile(editForm));
    setIsEditing(false);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  const handleCancel = () => {
    setEditForm({ ...profile });
    setIsEditing(false);
  };

  const handleChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="hero" style={{ padding: '40px 0', minHeight: '60vh', display: 'flex', alignItems: 'center' }}>
      <div className="card" style={{ width: '100%', position: 'relative' }}>
        {isLoggedIn && (
          <div style={{ position: 'absolute', top: '16px', right: '16px', zIndex: 100 }}>
            {isEditing ? (
              <div style={{ display: 'flex', gap: '8px' }}>
                <button className="btn btn-secondary btn-sm" onClick={handleCancel}>Cancel</button>
                <button className="btn btn-primary btn-sm" onClick={handleSave}>
                  <Save size={14} /> Save
                </button>
              </div>
            ) : (
              <button className="btn btn-secondary btn-sm" onClick={() => { setEditForm({ ...profile }); setIsEditing(true); }}>
                <Edit size={14} /> Edit Bio
              </button>
            )}
          </div>
        )}

        {savedSuccess && (
          <div style={{
            position: 'absolute',
            top: '16px',
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: 'rgba(16, 185, 129, 0.15)',
            border: '1px solid #10b981',
            color: '#10b981',
            padding: '6px 16px',
            borderRadius: '20px',
            fontSize: '0.8rem',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            animation: 'pulse 1s'
          }}>
            <Check size={14} /> Profile updated successfully!
          </div>
        )}

        {isEditing ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', padding: '10px 0' }}>
            <h4 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '8px', color: 'var(--accent)' }}>Edit Profile Info</h4>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Full Name</label>
                <input type="text" name="name" className="input" value={editForm.name} onChange={handleChange} />
              </div>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Job Title</label>
                <input type="text" name="title" className="input" value={editForm.title} onChange={handleChange} />
              </div>
            </div>

            <div>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Bio / Professional Summary</label>
              <textarea name="bio" rows="4" className="textarea" value={editForm.bio} onChange={handleChange}></textarea>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Location</label>
                <input type="text" name="location" className="input" value={editForm.location} onChange={handleChange} />
              </div>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Email Address</label>
                <input type="email" name="email" className="input" value={editForm.email} onChange={handleChange} />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>GitHub Profile Link</label>
                <input type="text" name="github" className="input" value={editForm.github} onChange={handleChange} />
              </div>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Telegram Link</label>
                <input type="text" name="telegram" className="input" value={editForm.telegram} onChange={handleChange} />
              </div>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ borderLeft: '4px solid var(--accent)', paddingLeft: '16px' }}>
              <span style={{
                fontSize: '0.85rem',
                textTransform: 'uppercase',
                letterSpacing: '2px',
                color: 'var(--accent)',
                fontWeight: 'bold',
                fontFamily: 'var(--font-header)'
              }}>
                Introducing
              </span>
              <h1 
                className={`cyber-glitch-text ${theme === 'cyberpunk' ? '' : 'float-animation'}`}
                data-text={profile.name}
                style={{ fontSize: theme === 'cyberpunk' ? '3rem' : '3.5rem', fontWeight: 900, marginTop: '8px' }}
              >
                {profile.name}
              </h1>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 500, color: 'var(--text-primary)', opacity: 0.9 }}>
                {profile.title}
              </h2>
            </div>

            <p style={{
              fontSize: '1.1rem',
              lineHeight: 1.7,
              color: 'var(--text-secondary)',
              maxWidth: '800px',
              fontWeight: 300,
              fontFamily: theme === 'cyberpunk' ? 'var(--font-family)' : 'inherit'
            }}>
              {profile.bio}
            </p>

            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '24px',
              marginTop: '15px',
              paddingTop: '20px',
              borderTop: '1px solid var(--border-color)',
              fontSize: '0.9rem',
              color: 'var(--text-secondary)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <MapPin size={16} color="var(--accent)" />
                <span>{profile.location}</span>
              </div>
              <a href={`mailto:${profile.email}`} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'inherit', textDecoration: 'none' }}>
                <Mail size={16} color="var(--accent)" />
                <span>{profile.email}</span>
              </a>
              <a href={`https://${profile.github}`} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'inherit', textDecoration: 'none' }}>
                <Github size={16} color="var(--accent)" />
                <span>{profile.github}</span>
              </a>
              <a href={`https://${profile.telegram}`} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'inherit', textDecoration: 'none' }}>
                <Send size={16} color="var(--accent)" />
                <span>{profile.telegram}</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
