import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addExperience, updateExperience, deleteExperience } from '../redux/portfolioSlice';
import { Briefcase, Plus, Trash2, Edit, Save, X } from 'lucide-react';

export default function ExperienceSection() {
  const dispatch = useDispatch();
  const experiences = useSelector((state) => state.portfolio.experiences);
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  // Forms
  const [addForm, setAddForm] = useState({ role: '', company: '', duration: '', details: '' });
  const [editForm, setEditForm] = useState({ id: null, role: '', company: '', duration: '', details: '' });

  const handleAddSubmit = (e) => {
    e.preventDefault();
    const id = Date.now();
    dispatch(addExperience({ id, ...addForm }));
    setAddForm({ role: '', company: '', duration: '', details: '' });
    setShowAddForm(false);
  };

  const handleEditClick = (exp) => {
    setEditForm({ ...exp });
    setEditingId(exp.id);
  };

  const handleEditSave = (e) => {
    e.preventDefault();
    dispatch(updateExperience(editForm));
    setEditingId(null);
  };

  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this experience record?")) {
      dispatch(deleteExperience(id));
    }
  };

  return (
    <div style={{ marginBottom: '40px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Briefcase size={22} color="var(--accent)" />
          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, margin: 0 }}>Journey Timeline</h2>
        </div>
        {isLoggedIn && !showAddForm && (
          <button className="btn btn-secondary btn-sm" onClick={() => setShowAddForm(true)}>
            <Plus size={14} /> Add Experience
          </button>
        )}
      </div>

      {showAddForm && (
        <form onSubmit={handleAddSubmit} className="card" style={{ marginBottom: '24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <h3 style={{ color: 'var(--accent)', fontSize: '1.1rem' }}>Add Experience</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Role / Title</label>
              <input type="text" className="input" placeholder="Senior Engineer" value={addForm.role} onChange={(e) => setAddForm({ ...addForm, role: e.target.value })} required />
            </div>
            <div>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Company</label>
              <input type="text" className="input" placeholder="Google Inc." value={addForm.company} onChange={(e) => setAddForm({ ...addForm, company: e.target.value })} required />
            </div>
          </div>
          <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Duration</label>
            <input type="text" className="input" placeholder="2023 - Present" value={addForm.duration} onChange={(e) => setAddForm({ ...addForm, duration: e.target.value })} required />
          </div>
          <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Key Achievements / Details</label>
            <textarea className="textarea" rows="3" placeholder="Led redesign..." value={addForm.details} onChange={(e) => setAddForm({ ...addForm, details: e.target.value })} required></textarea>
          </div>
          <div style={{ display: 'flex', justifySelf: 'flex-end', gap: '10px' }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setShowAddForm(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary btn-sm">Save Record</button>
          </div>
        </form>
      )}

      <div className="timeline">
        {experiences.map((exp) => (
          <div key={exp.id} className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              {editingId === exp.id ? (
                <form onSubmit={handleEditSave} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    <input type="text" className="input" value={editForm.role} onChange={(e) => setEditForm({ ...editForm, role: e.target.value })} required />
                    <input type="text" className="input" value={editForm.company} onChange={(e) => setEditForm({ ...editForm, company: e.target.value })} required />
                  </div>
                  <input type="text" className="input" value={editForm.duration} onChange={(e) => setEditForm({ ...editForm, duration: e.target.value })} required />
                  <textarea className="textarea" rows="3" value={editForm.details} onChange={(e) => setEditForm({ ...editForm, details: e.target.value })} required></textarea>
                  <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                    <button type="button" className="btn btn-secondary btn-sm" onClick={() => setEditingId(null)}>Cancel</button>
                    <button type="submit" className="btn btn-primary btn-sm">Save</button>
                  </div>
                </form>
              ) : (
                <div>
                  {isLoggedIn && (
                    <div style={{ position: 'absolute', top: '12px', right: '12px', display: 'flex', gap: '6px' }}>
                      <button className="btn btn-secondary btn-sm" style={{ padding: '4px' }} onClick={() => handleEditClick(exp)} title="Edit Experience">
                        <Edit size={12} />
                      </button>
                      <button className="btn btn-danger btn-sm" style={{ padding: '4px' }} onClick={() => handleDelete(exp.id)} title="Delete Experience">
                        <Trash2 size={12} />
                      </button>
                    </div>
                  )}
                  <span style={{ fontSize: '0.8rem', color: 'var(--accent)', fontWeight: 'bold' }}>{exp.duration}</span>
                  <h3 style={{ fontSize: '1.2rem', marginTop: '4px' }}>{exp.role}</h3>
                  <h4 style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', fontWeight: 500, marginBottom: '10px' }}>
                    {exp.company}
                  </h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                    {exp.details}
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
