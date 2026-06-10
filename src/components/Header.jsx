import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setTheme } from '../redux/themeSlice';
import { setActiveTab } from '../redux/portfolioSlice';
import { logout, openLoginModal } from '../redux/authSlice';
import { Terminal, Shield, LogOut, Sun, Moon, Zap, User, Code, Briefcase, Mail, FolderGit, LayoutDashboard, UserCircle2 } from 'lucide-react';

export default function Header() {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme.current);
  const activeTab = useSelector((state) => state.portfolio.activeTab);
  const { isLoggedIn, user } = useSelector((state) => state.auth);

  const navigation = [
    { id: 'profile', label: 'Profile', icon: UserCircle2 },
    { id: 'about', label: 'About', icon: User },
    { id: 'skills', label: 'Skills & Experience', icon: Code },
    { id: 'projects', label: 'Projects', icon: FolderGit },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  return (
    <header className="site-header">
      <div className="header-container">
        <a href="#home" className="site-logo" onClick={(e) => { e.preventDefault(); dispatch(setActiveTab('about')); }}>
          <Terminal size={20} className={theme === 'cyberpunk' ? 'float-animation' : ''} />
          <span>Meron<span style={{ color: 'var(--accent)' }}> Mulugeta</span></span>
        </a>

        <nav className="site-nav">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => dispatch(setActiveTab(item.id))}
                className={`nav-link ${activeTab === item.id ? 'active' : ''}`}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Icon size={14} />
                  {item.label}
                </span>
              </button>
            );
          })}
          {isLoggedIn && (
            <button
              onClick={() => dispatch(setActiveTab('dashboard'))}
              className={`nav-link ${activeTab === 'dashboard' ? 'active' : ''}`}
              style={{ color: 'var(--accent)', fontWeight: 'bold' }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <LayoutDashboard size={14} />
                Dashboard
              </span>
            </button>
          )}
        </nav>

        <div className="header-actions">
          {/* Theme Switcher Pill */}
          <div className="theme-selector-pill">
            <button
              className={theme === 'minimal' ? 'active' : ''}
              onClick={() => dispatch(setTheme('minimal'))}
              title="Minimal Theme"
            >
              <Sun size={14} />
            </button>
            <button
              className={theme === 'dark-mode' ? 'active' : ''}
              onClick={() => dispatch(setTheme('dark-mode'))}
              title="Dark Tech Theme"
            >
              <Moon size={14} />
            </button>
            <button
              className={theme === 'cyberpunk' ? 'active' : ''}
              onClick={() => dispatch(setTheme('cyberpunk'))}
              title="Cyberpunk Theme"
            >
              <Zap size={14} />
            </button>
          </div>

          {/* Admin auth triggers */}
          {isLoggedIn ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Shield size={12} color="var(--accent)" />
                {user?.name || 'Admin'}
              </span>
              <button className="btn btn-secondary btn-sm" onClick={() => dispatch(logout())} title="Sign Out">
                <LogOut size={14} />
              </button>
            </div>
          ) : (
            <button className="btn btn-primary btn-sm" onClick={() => dispatch(openLoginModal())}>
              Sign In
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
