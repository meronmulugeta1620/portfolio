import React, { useRef, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { importPortfolio, setActiveTab } from '../redux/portfolioSlice';
import { LayoutDashboard, Eye, Touchpad, MessageSquare, Mail, Download, Upload, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function AnalyticsDashboard() {
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);
  const analytics = useSelector((state) => state.portfolio.analytics);
  const entireState = useSelector((state) => state.portfolio);
  const theme = useSelector((state) => state.theme.current);
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  
  const [importStatus, setImportStatus] = useState({ type: '', msg: '' });

  if (!isLoggedIn) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '50px 20px', maxWidth: '500px', margin: '40px auto' }}>
        <AlertTriangle size={48} color="#f59e0b" style={{ margin: '0 auto 16px auto' }} />
        <h3>Access Restricted</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '8px' }}>
          Please sign in using the button in the header to view this analytics page.
        </p>
      </div>
    );
  }

  // Pure CSS chart calculations
  const maxVal = Math.max(analytics.views, analytics.projectClicks, analytics.chatInteractions, analytics.contactSubmissions, 1);
  const getPercentHeight = (val) => {
    return `${Math.max((val / maxVal) * 100, 5)}%`;
  };

  // Export State as JSON file download
  const handleExportData = () => {
    try {
      const exportObject = {
        profile: entireState.profile,
        skills: entireState.skills,
        projects: entireState.projects,
        experiences: entireState.experiences,
        analytics: entireState.analytics,
        messages: entireState.messages
      };

      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(exportObject, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", "portfolio_backup.json");
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
    } catch (err) {
      console.error(err);
      alert("Failed to export data.");
    }
  };

  // Import JSON backup file
  const handleImportFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const importedData = JSON.parse(event.target.result);
        
        // Simple validation
        if (!importedData.profile || !importedData.skills || !importedData.projects) {
          setImportStatus({ type: 'error', msg: 'Invalid JSON schema: Missing profile, skills, or projects fields.' });
          return;
        }

        dispatch(importPortfolio(importedData));
        setImportStatus({ type: 'success', msg: 'Portfolio backup imported successfully!' });
        setTimeout(() => setImportStatus({ type: '', msg: '' }), 4000);
      } catch (err) {
        setImportStatus({ type: 'error', msg: 'Error parsing JSON file. Make sure it is valid.' });
      }
    };
    reader.readAsText(file);
  };

  return (
    <div style={{ marginBottom: '40px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
        <LayoutDashboard size={22} color="var(--accent)" />
        <h2 style={{ fontSize: '1.8rem', fontWeight: 700, margin: 0 }}>Analytics Dashboard</h2>
      </div>

      <div className="analytics-grid">
        <div className="card analytics-card">
          <Eye size={20} color="var(--accent)" style={{ margin: '0 auto' }} />
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '8px' }}>Total Views</div>
          <div className="analytics-number">{analytics.views}</div>
        </div>
        <div className="card analytics-card">
          <Touchpad size={20} color="var(--accent)" style={{ margin: '0 auto' }} />
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '8px' }}>Project Clicks</div>
          <div className="analytics-number">{analytics.projectClicks}</div>
        </div>
        <div className="card analytics-card">
          <MessageSquare size={20} color="var(--accent)" style={{ margin: '0 auto' }} />
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '8px' }}>Chat Queries</div>
          <div className="analytics-number">{analytics.chatInteractions}</div>
        </div>
        <div className="card analytics-card">
          <Mail size={20} color="var(--accent)" style={{ margin: '0 auto' }} />
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '8px' }}>Inquiries</div>
          <div className="analytics-number">{analytics.contactSubmissions}</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
        
        {/* CSS Chart */}
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', marginBottom: '10px' }}>Traffic Distribution</h3>
          <div className="chart-container">
            <div className="chart-bar-wrapper">
              <div className="chart-bar" data-value={analytics.views} style={{ height: getPercentHeight(analytics.views) }}></div>
              <div className="chart-label">Views</div>
            </div>
            <div className="chart-bar-wrapper">
              <div className="chart-bar" data-value={analytics.projectClicks} style={{ height: getPercentHeight(analytics.projectClicks) }}></div>
              <div className="chart-label">Clicks</div>
            </div>
            <div className="chart-bar-wrapper">
              <div className="chart-bar" data-value={analytics.chatInteractions} style={{ height: getPercentHeight(analytics.chatInteractions) }}></div>
              <div className="chart-label">Chat</div>
            </div>
            <div className="chart-bar-wrapper">
              <div className="chart-bar" data-value={analytics.contactSubmissions} style={{ height: getPercentHeight(analytics.contactSubmissions) }}></div>
              <div className="chart-label">Inbox</div>
            </div>
          </div>
        </div>

        {/* Data Import/Export Control Center */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '12px' }}>Database Control Center</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '20px' }}>
            Export your portfolio profile configuration (JSON format) to save your edits locally, or import a previously saved profile file.
          </p>

          {importStatus.msg && (
            <div style={{
              backgroundColor: importStatus.type === 'success' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
              border: `1px solid ${importStatus.type === 'success' ? '#10b981' : '#ef4444'}`,
              color: importStatus.type === 'success' ? '#10b981' : '#ef4444',
              padding: '10px',
              borderRadius: 'var(--border-radius)',
              fontSize: '0.8rem',
              marginBottom: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              {importStatus.type === 'success' && <CheckCircle2 size={14} />}
              <span>{importStatus.msg}</span>
            </div>
          )}

          <div style={{ display: 'flex', gap: '12px' }}>
            <button className="btn btn-primary" style={{ flex: 1, fontSize: '0.8rem' }} onClick={handleExportData}>
              <Download size={14} />
              Export JSON
            </button>
            <button className="btn btn-secondary" style={{ flex: 1, fontSize: '0.8rem' }} onClick={() => fileInputRef.current?.click()}>
              <Upload size={14} />
              Import JSON
            </button>
          </div>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImportFileChange}
            accept=".json"
            style={{ display: 'none' }}
          />
        </div>

      </div>
    </div>
  );
}
