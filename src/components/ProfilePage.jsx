import React, { useState, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateProfile, setActiveTab } from '../redux/portfolioSlice';
import { motion } from 'framer-motion';
import {
  MapPin, Mail, Send, Edit3, Save, X, Camera,
  Award, Code2, Coffee, Briefcase, ExternalLink, Star
} from 'lucide-react';
import profileImg from '../assets/profile.png';

// ── Social Icons ──────────────────────────────────────────
const GithubIcon = ({ size = 18 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

// ── Stat Card ─────────────────────────────────────────────
const StatCard = ({ icon: Icon, value, label, color, delay }) => (
  <motion.div
    className="profile-stat-card"
    initial={{ opacity: 0, y: 20, scale: 0.92 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
    whileHover={{ y: -6, scale: 1.04, transition: { duration: 0.2 } }}
  >
    <div className="profile-stat-icon" style={{ color }}><Icon size={22} /></div>
    <div className="profile-stat-value" style={{ color }}>{value}</div>
    <div className="profile-stat-label">{label}</div>
  </motion.div>
);

// Profile tech stack — without React (shown separately in skills)
const PROFILE_SKILLS = [
  "HTML5 / CSS3",
  "JavaScript (ES6+)",
  "Node.js & Express.js",
  "Git & GitHub Actions",
  "Framer Motion",
  "Responsive UI/UX Design",
];

// ── Main Component ────────────────────────────────────────
export default function ProfilePage() {
  const dispatch = useDispatch();
  const profile  = useSelector((s) => s.portfolio.profile);
  const projects = useSelector((s) => s.portfolio.projects);
  const isLoggedIn = useSelector((s) => s.auth.isLoggedIn);
  const theme    = useSelector((s) => s.theme.current);

  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm]   = useState({ ...profile });
  const [avatarSrc, setAvatarSrc] = useState(profile.avatar || profileImg);
  const [savedMsg, setSavedMsg]   = useState(false);
  const fileRef = useRef(null);

  const handleSave = () => {
    dispatch(updateProfile({ ...editForm, avatar: avatarSrc }));
    setIsEditing(false);
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 2500);
  };

  const handleCancel = () => {
    setEditForm({ ...profile });
    setAvatarSrc(profile.avatar || profileImg);
    setIsEditing(false);
  };

  const handleChange = (e) => setEditForm({ ...editForm, [e.target.name]: e.target.value });

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setAvatarSrc(ev.target.result);
    reader.readAsDataURL(file);
  };

  // Container animation
  const containerAnim = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } },
  };
  const itemAnim = {
    hidden: { opacity: 0, y: 24 },
    show:   { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <motion.section
      id="profile-page"
      variants={containerAnim}
      initial="hidden"
      animate="show"
      style={{ padding: '40px 0' }}
    >
      {/* Success Toast */}
      {savedMsg && <div className="profile-toast">✓ Profile saved successfully!</div>}

      {/* ══════════════════════════════════
          HERO BANNER
      ══════════════════════════════════ */}
      <motion.div className="profile-hero-banner" variants={itemAnim}>
        <div className="profile-hero-bg-rings" />
        <div className="profile-hero-content">

          {/* ── Avatar ── */}
          <motion.div
            className="profile-avatar-wrapper"
            whileHover={{ scale: 1.04 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          >
            <div className={`profile-avatar-ring ${theme === 'cyberpunk' ? 'cyber-ring' : ''}`}>
              <img
                src={avatarSrc}
                alt={profile.name}
                className="profile-avatar-img"
                onError={(e) => { e.target.src = profileImg; }}
              />
              {isEditing && (
                <button
                  className="profile-avatar-upload-btn"
                  onClick={() => fileRef.current?.click()}
                  title="Change photo"
                >
                  <Camera size={16} /><span>Change</span>
                </button>
              )}
            </div>
            <div className="avatar-deco-ring avatar-deco-ring-1" />
            <div className="avatar-deco-ring avatar-deco-ring-2" />
          </motion.div>

          <input ref={fileRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleAvatarChange} />

          {/* ── Name & Title ── */}
          {isEditing ? (
            <div className="profile-edit-inline">
              <input name="name"  value={editForm.name}  onChange={handleChange} className="input profile-edit-name-input"  placeholder="Full Name" />
              <input name="title" value={editForm.title} onChange={handleChange} className="input profile-edit-title-input" placeholder="Job Title" />
            </div>
          ) : (
            <div className="profile-hero-text">
              <motion.h1
                className={`profile-name ${theme === 'cyberpunk' ? 'cyber-glitch-text' : ''}`}
                data-text={profile.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                {profile.name}
              </motion.h1>
              <p className="profile-title-badge">{profile.title}</p>
            </div>
          )}

          {/* ── Location / Email chips ── */}
          <div className="profile-chips">
            <span className="profile-chip">
              <MapPin size={13} />
              {isEditing
                ? <input name="location" value={editForm.location} onChange={handleChange} className="profile-chip-input" />
                : profile.location}
            </span>
            <span className="profile-chip">
              <Mail size={13} />
              {isEditing
                ? <input name="email" value={editForm.email} onChange={handleChange} className="profile-chip-input" />
                : profile.email}
            </span>
            <span className="profile-chip profile-chip-status">
              <span className="live-pulse" /> Available for work
            </span>
          </div>

          {/* ── Social links ── */}
          {!isEditing && (
            <div className="profile-socials">
              {[
                { href: profile.github,   icon: <GithubIcon size={15} />, label: 'GitHub' },
                { href: profile.telegram, icon: <Send size={15} />,       label: 'Telegram' },
              ].map(({ href, icon, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="profile-social-btn"
                  whileHover={{ y: -3, scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                >
                  {icon}<span>{label}</span>
                </motion.a>
              ))}
              <motion.button
                className="profile-social-btn profile-cta"
                onClick={() => dispatch(setActiveTab('contact'))}
                whileHover={{ y: -3, scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
              >
                <Mail size={15} /><span>Hire Me</span>
              </motion.button>
            </div>
          )}

          {/* ── Admin Controls ── */}
          {isLoggedIn && (
            <div className="profile-admin-controls">
              {isEditing ? (
                <>
                  <button className="btn btn-secondary btn-sm" onClick={handleCancel}><X size={14} /> Cancel</button>
                  <button className="btn btn-primary btn-sm"   onClick={handleSave}><Save size={14} /> Save Profile</button>
                </>
              ) : (
                <button className="btn btn-secondary btn-sm" onClick={() => { setEditForm({ ...profile }); setIsEditing(true); }}>
                  <Edit3 size={14} /> Edit Profile
                </button>
              )}
            </div>
          )}
        </div>
      </motion.div>

      {/* ══════════════════════════════════
          STATS ROW  (only 2 years exp + projects built)
      ══════════════════════════════════ */}
      <div className="profile-stats-row profile-stats-row--slim">
        <StatCard icon={Briefcase} value="2+"  label="Years Experience" color="var(--accent)"           delay={0.05} />
        <StatCard icon={Code2}     value={projects.length} label="Projects Built" color="var(--accent-secondary)" delay={0.10} />
        <StatCard icon={Star}      value="2"   label="Roles Held"       color="var(--accent)"           delay={0.15} />
      </div>

      {/* ══════════════════════════════════
          BIO + TECH STACK
      ══════════════════════════════════ */}
      <div className="profile-two-col">

        {/* Bio */}
        <motion.div className="card profile-bio-card" variants={itemAnim} whileHover={{ y: -4, transition: { duration: 0.2 } }}>
          <div className="profile-section-label">
            <Award size={14} style={{ color: 'var(--accent)' }} /> About Me
          </div>
          {isEditing ? (
            <textarea name="bio" rows={6} className="textarea" value={editForm.bio} onChange={handleChange} placeholder="Professional bio..." />
          ) : (
            <p className="profile-bio-text">{profile.bio}</p>
          )}
          {!isEditing && (
            <div className="profile-quick-links">
              <motion.button className="profile-quick-link" onClick={() => dispatch(setActiveTab('projects'))} whileHover={{ scale: 1.05 }}>
                <ExternalLink size={13} /> View Projects
              </motion.button>
              <motion.button className="profile-quick-link" onClick={() => dispatch(setActiveTab('skills'))} whileHover={{ scale: 1.05 }}>
                <Code2 size={13} /> See Skills
              </motion.button>
            </div>
          )}
        </motion.div>

        {/* Tech Stack */}
        <motion.div className="card profile-skills-card" variants={itemAnim} whileHover={{ y: -4, transition: { duration: 0.2 } }}>
          <div className="profile-section-label">
            <Code2 size={14} style={{ color: 'var(--accent)' }} /> Tech Stack
          </div>
          <div className="profile-skills-grid">
            {PROFILE_SKILLS.map((skill, i) => (
              <motion.span
                key={i}
                className="profile-skill-tag"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.15 + i * 0.06, duration: 0.35 }}
                whileHover={{ scale: 1.08, y: -2 }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ══════════════════════════════════
          FEATURED PROJECTS STRIP
      ══════════════════════════════════ */}
      <motion.div className="card" style={{ marginTop: '24px' }} variants={itemAnim}>
        <div className="profile-section-label" style={{ marginBottom: '16px' }}>
          <Briefcase size={14} style={{ color: 'var(--accent)' }} />
          Featured Projects
          <button className="profile-see-all" onClick={() => dispatch(setActiveTab('projects'))}>See all →</button>
        </div>
        <div className="profile-projects-strip">
          {projects.slice(0, 3).map((project, idx) => (
            <motion.div
              key={project.id}
              className="profile-project-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + idx * 0.1, duration: 0.4 }}
              whileHover={{ y: -6, scale: 1.02, transition: { duration: 0.2 } }}
            >
              <div className="profile-project-img" style={{ backgroundImage: `url(${project.image})` }} />
              <div className="profile-project-body">
                <h4 className="profile-project-title">{project.title}</h4>
                <p className="profile-project-desc">{project.description}</p>
                <div className="profile-project-tags">
                  {project.tags.slice(0, 3).map((t, i) => <span key={i} className="badge">{t}</span>)}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

    </motion.section>
  );
}
