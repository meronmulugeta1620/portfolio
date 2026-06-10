import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addContactMessage, deleteContactMessage } from '../redux/portfolioSlice';
import { Mail, Send, Trash2, Calendar, User, MessageSquare } from 'lucide-react';

export default function ContactSection() {
  const dispatch = useDispatch();
  const messages = useSelector((state) => state.portfolio.messages);
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const theme = useSelector((state) => state.theme.current);

  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    const newMessage = {
      id: Date.now(),
      name: form.name,
      email: form.email,
      message: form.message,
      timestamp: new Date().toLocaleString()
    };

    dispatch(addContactMessage(newMessage));
    setForm({ name: '', email: '', message: '' });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const handleDeleteMessage = (id) => {
    if (confirm("Delete this message from your inbox?")) {
      dispatch(deleteContactMessage(id));
    }
  };

  return (
    <div style={{ marginBottom: '40px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
        <Mail size={22} color="var(--accent)" />
        <h2 style={{ fontSize: '1.8rem', fontWeight: 700, margin: 0 }}>Get In Touch</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: isLoggedIn ? '1fr' : 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
        {/* Contact Form or Admin Inbox */}
        {isLoggedIn ? (
          <div className="card">
            <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', color: 'var(--accent)', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>
              Admin Inbox ({messages.length} messages)
            </h3>
            
            {messages.length === 0 ? (
              <p style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                Your inbox is currently empty.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {messages.map((msg) => (
                  <div key={msg.id} className="card" style={{ padding: '16px', backgroundColor: 'var(--bg-tertiary)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px' }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600, fontSize: '0.95rem' }}>
                          <User size={14} color="var(--accent)" />
                          <span>{msg.name}</span>
                          <span style={{ fontSize: '0.8rem', fontWeight: 400, color: 'var(--text-muted)' }}>({msg.email})</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                          <Calendar size={12} />
                          <span>{msg.timestamp}</span>
                        </div>
                      </div>
                      <button className="btn btn-danger btn-sm" style={{ padding: '4px' }} onClick={() => handleDeleteMessage(msg.id)} title="Delete message">
                        <Trash2 size={12} />
                      </button>
                    </div>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-primary)', marginTop: '12px', lineHeight: 1.5, whiteSpace: 'pre-wrap' }}>
                      {msg.message}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <>
            <div className="card">
              <h3 style={{ fontSize: '1.2rem', marginBottom: '16px' }}>Send A Message</h3>
              
              {submitted && (
                <div style={{
                  backgroundColor: 'rgba(16, 185, 129, 0.15)',
                  border: '1px solid #10b981',
                  color: '#10b981',
                  padding: '12px',
                  borderRadius: 'var(--border-radius)',
                  fontSize: '0.9rem',
                  marginBottom: '16px'
                }}>
                  Thank you! Your message was sent successfully. We will be in touch shortly.
                </div>
              )}

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Your Name</label>
                  <input
                    type="text"
                    className="input"
                    placeholder="Enter your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Email Address</label>
                  <input
                    type="email"
                    className="input"
                    placeholder="Enter your email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Message</label>
                  <textarea
                    className="textarea"
                    rows="4"
                    placeholder="Describe your project, question, or job offer..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
                  <Send size={14} />
                  Send Message
                </button>
              </form>
            </div>

            <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '16px' }}>Connect Directly</h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '20px' }}>
                If you prefer instant messaging or direct email, feel free to reach out using the official links or via the live assistant widget on the bottom right.
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ padding: '12px', background: 'var(--bg-tertiary)', borderRadius: 'var(--border-radius)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Mail size={18} color="var(--accent)" />
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Email</div>
                    <a href="mailto:meronmulugeta684@gmail.com" style={{ color: 'var(--text-primary)', textDecoration: 'none', fontSize: '0.85rem', fontWeight: 600 }}>meronmulugeta684@gmail.com</a>
                  </div>
                </div>
                <div style={{ padding: '12px', background: 'var(--bg-tertiary)', borderRadius: 'var(--border-radius)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <MessageSquare size={18} color="var(--accent)" />
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Telegram</div>
                    <a href="https://t.me/Merina_005" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-primary)', textDecoration: 'none', fontSize: '0.85rem', fontWeight: 600 }}>t.me/Merina_005</a>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
