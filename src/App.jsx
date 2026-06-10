import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { incrementViews, simulateTraffic } from './redux/portfolioSlice';
import { AnimatePresence, motion } from 'framer-motion';

// Components
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import AuthModal from './components/AuthModal';
import ChatWidget from './components/ChatWidget';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import ProfilePage from './components/ProfilePage';

// Icons
import { Terminal, Users } from 'lucide-react';

// Page transition variants — 3D slide + depth feel
const pageVariants = {
  initial: {
    opacity: 0,
    y: 24,
    scale: 0.97,
    rotateX: 3,
    filter: 'blur(4px)',
  },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: {
    opacity: 0,
    y: -16,
    scale: 0.96,
    rotateX: -3,
    filter: 'blur(4px)',
    transition: {
      duration: 0.28,
      ease: [0.4, 0, 1, 1],
    },
  },
};

export default function App() {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme.current);
  const activeTab = useSelector((state) => state.portfolio.activeTab);
  const analytics = useSelector((state) => state.portfolio.analytics);

  // 1. Log view on initial load
  useEffect(() => {
    dispatch(incrementViews());
  }, [dispatch]);

  // 2. Background visitor simulation ticks
  useEffect(() => {
    const trafficInterval = setInterval(() => {
      const randomViews = Math.floor(Math.random() * 4);
      const randomClicks = Math.random() > 0.6 ? Math.floor(Math.random() * 2) + 1 : 0;
      if (randomViews > 0 || randomClicks > 0) {
        dispatch(simulateTraffic({ views: randomViews, clicks: randomClicks }));
      }
    }, 12000);
    return () => clearInterval(trafficInterval);
  }, [dispatch]);

  // Render content based on selected tab
  const renderContent = () => {
    switch (activeTab) {
      case 'about':    return <HeroSection />;
      case 'skills':   return <><SkillsSection /><ExperienceSection /></>;
      case 'projects': return <ProjectsSection />;
      case 'contact':  return <ContactSection />;
      case 'dashboard':return <AnalyticsDashboard />;
      case 'profile':  return <ProfilePage />;
      default:         return <HeroSection />;
    }
  };

  return (
    <div className={`app-container theme-${theme}`} style={{ perspective: '1200px' }}>
      {/* Dynamic Grid Overlay for Cyberpunk Theme */}
      {theme === 'cyberpunk' && <div className="grid-overlay" />}

      {/* Header / Navigation */}
      <Header />

      {/* Main Sections with Framer Motion page transitions */}
      <main className="main-content">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeTab}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            style={{ transformStyle: 'preserve-3d', willChange: 'transform, opacity' }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer & Live Stats */}
      <footer className="site-footer">
        <div className="footer-container">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Terminal size={16} />
            <span>© {new Date().getFullYear()} Meron Mulugeta. Created with React & Redux.</span>
          </div>

          <div className="footer-counter" title="Live simulation tracking">
            <span className="live-pulse"></span>
            <Users size={14} style={{ marginRight: '4px' }} />
            <span>Live views: <strong style={{ color: 'var(--accent)' }}>{analytics.views}</strong></span>
          </div>
        </div>
      </footer>

      {/* Modals & Chat Elements */}
      <AuthModal />
      <ChatWidget />
    </div>
  );
}
