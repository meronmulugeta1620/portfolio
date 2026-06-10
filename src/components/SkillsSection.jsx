import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addSkill, deleteSkill } from '../redux/portfolioSlice';
import { Plus, X, Award, Trash2 } from 'lucide-react';

export default function SkillsSection() {
  const dispatch = useDispatch();
  const skills = useSelector((state) => state.portfolio.skills);
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const theme = useSelector((state) => state.theme.current);
  const [newSkill, setNewSkill] = useState('');

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (newSkill.trim()) {
      dispatch(addSkill(newSkill.trim()));
      setNewSkill('');
    }
  };

  return (
    <div style={{ marginBottom: '40px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
        <Award size={22} color="var(--accent)" />
        <h2 style={{ fontSize: '1.8rem', fontWeight: 700, margin: 0 }}>Core Capabilities</h2>
      </div>

      <div className="card" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
          {skills.map((skill) => (
            <div 
              key={skill} 
              className="badge" 
              style={{ 
                fontSize: '0.9rem', 
                padding: '8px 14px', 
                display: 'inline-flex', 
                alignItems: 'center', 
                gap: '8px',
                borderColor: theme === 'cyberpunk' ? 'var(--border-color)' : '',
              }}
            >
              <span>{skill}</span>
              {isLoggedIn && (
                <button 
                  onClick={() => dispatch(deleteSkill(skill))}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#ef4444',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    padding: 0
                  }}
                  title={`Remove ${skill}`}
                >
                  <X size={14} />
                </button>
              )}
            </div>
          ))}
        </div>

        {isLoggedIn && (
          <form 
            onSubmit={handleAddSkill} 
            style={{ 
              marginTop: '24px', 
              paddingTop: '20px', 
              borderTop: '1px solid var(--border-color)', 
              display: 'flex', 
              gap: '12px',
              maxWidth: '400px'
            }}
          >
            <input 
              type="text" 
              className="input" 
              placeholder="Add new skill (e.g. Docker, Python)..."
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
            />
            <button type="submit" className="btn btn-primary" style={{ padding: '8px 16px' }}>
              <Plus size={16} />
              Add
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
