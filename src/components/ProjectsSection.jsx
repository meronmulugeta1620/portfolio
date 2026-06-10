import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addProject, updateProject, deleteProject, incrementProjectClicks } from '../redux/portfolioSlice';
import { FolderGit, Plus, Trash2, Edit, ExternalLink, Sparkles, AlertCircle } from 'lucide-react';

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


export default function ProjectsSection() {
  const dispatch = useDispatch();
  const projects = useSelector((state) => state.portfolio.projects);
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const theme = useSelector((state) => state.theme.current);

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);
  
  // Forms
  const [addForm, setAddForm] = useState({ title: '', description: '', tags: '', repoLink: '', demoLink: '', image: '' });
  const [editForm, setEditForm] = useState({ id: null, title: '', description: '', tags: '', repoLink: '', demoLink: '', image: '' });

  // Mock AI Generator logic
  const handleAiGenerate = (mode) => {
    const title = mode === 'add' ? addForm.title : editForm.title;
    const tags = mode === 'add' ? addForm.tags : editForm.tags;

    if (!title) {
      alert("Please enter a Project Title first so the AI knows what to write!");
      return;
    }

    setAiLoading(true);

    // AI templates generator helper
    setTimeout(() => {
      const adjectiveList = ["high-performance", "secure", "next-generation", "modular", "intuitive", "scalable", "beautifully-crafted"];
      const actionList = ["simplifying cloud state", "accelerating interactive rendering", "redefining user experiences", "optimizing server metrics", "visualizing network streams"];
      const focusList = ["modern web standards", "performance tuning", "fluid micro-animations", "clean architectural code", "highly responsive user grids"];
      
      const adj = adjectiveList[Math.floor(Math.random() * adjectiveList.length)];
      const action = actionList[Math.floor(Math.random() * actionList.length)];
      const focus = focusList[Math.floor(Math.random() * focusList.length)];
      
      const tagsString = tags ? ` utilizing ${tags}` : '';
      const description = `A ${adj} web application designed for ${action}${tagsString}. Built with a strong emphasis on ${focus}, featuring smooth layout orchestration and cross-platform reliability.`;

      // Typewriter simulator
      let i = 0;
      const targetStateUpdate = (txt) => {
        if (mode === 'add') {
          setAddForm((prev) => ({ ...prev, description: txt }));
        } else {
          setEditForm((prev) => ({ ...prev, description: txt }));
        }
      };

      const timer = setInterval(() => {
        if (i < description.length) {
          targetStateUpdate(description.slice(0, i + 1));
          i += 3; // speed up typewriter slightly
        } else {
          targetStateUpdate(description);
          clearInterval(timer);
          setAiLoading(false);
        }
      }, 30);

    }, 1200);
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    const id = Date.now();
    const formattedTags = addForm.tags.split(',').map(t => t.trim()).filter(Boolean);
    const imageUrl = addForm.image || "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&auto=format&fit=crop&q=60";
    
    dispatch(addProject({ 
      id, 
      title: addForm.title,
      description: addForm.description,
      tags: formattedTags,
      repoLink: addForm.repoLink || 'https://github.com',
      demoLink: addForm.demoLink || 'https://github.com',
      image: imageUrl
    }));
    
    setAddForm({ title: '', description: '', tags: '', repoLink: '', demoLink: '', image: '' });
    setShowAddForm(false);
  };

  const handleEditClick = (proj) => {
    setEditForm({ 
      id: proj.id,
      title: proj.title,
      description: proj.description,
      tags: proj.tags.join(', '),
      repoLink: proj.repoLink,
      demoLink: proj.demoLink,
      image: proj.image
    });
    setEditingId(proj.id);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    const formattedTags = editForm.tags.split(',').map(t => t.trim()).filter(Boolean);
    dispatch(updateProject({
      id: editForm.id,
      title: editForm.title,
      description: editForm.description,
      tags: formattedTags,
      repoLink: editForm.repoLink,
      demoLink: editForm.demoLink,
      image: editForm.image
    }));
    setEditingId(null);
  };

  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this project?")) {
      dispatch(deleteProject(id));
    }
  };

  const handleProjectClick = () => {
    dispatch(incrementProjectClicks());
  };

  return (
    <div style={{ marginBottom: '40px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <FolderGit size={22} color="var(--accent)" />
          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, margin: 0 }}>Featured Projects</h2>
        </div>
        {isLoggedIn && !showAddForm && (
          <button className="btn btn-secondary btn-sm" onClick={() => setShowAddForm(true)}>
            <Plus size={14} /> Add Project
          </button>
        )}
      </div>

      {showAddForm && (
        <form onSubmit={handleAddSubmit} className="card" style={{ marginBottom: '24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <h3 style={{ color: 'var(--accent)', fontSize: '1.1rem' }}>Add New Project</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Project Title</label>
              <input type="text" className="input" placeholder="Neural Dashboard" value={addForm.title} onChange={(e) => setAddForm({ ...addForm, title: e.target.value })} required />
            </div>
            <div>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Technologies (comma separated)</label>
              <input type="text" className="input" placeholder="React, Redux, Three.js" value={addForm.tags} onChange={(e) => setAddForm({ ...addForm, tags: e.target.value })} required />
            </div>
          </div>

          <div style={{ position: 'relative' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Project Description</label>
              <button 
                type="button" 
                className="btn btn-secondary btn-sm"
                onClick={() => handleAiGenerate('add')}
                style={{ fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px', border: '1px solid var(--accent)', color: 'var(--accent)' }}
                disabled={aiLoading}
              >
                <Sparkles size={12} />
                {aiLoading ? 'Enhancing...' : 'AI Enhance 🤖'}
              </button>
            </div>
            <textarea className="textarea" rows="3" placeholder="A web app for..." value={addForm.description} onChange={(e) => setAddForm({ ...addForm, description: e.target.value })} required></textarea>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>GitHub Repo Link</label>
              <input type="text" className="input" placeholder="https://github.com/user/project" value={addForm.repoLink} onChange={(e) => setAddForm({ ...addForm, repoLink: e.target.value })} />
            </div>
            <div>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Live Demo Link</label>
              <input type="text" className="input" placeholder="https://project-demo.com" value={addForm.demoLink} onChange={(e) => setAddForm({ ...addForm, demoLink: e.target.value })} />
            </div>
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Image URL (Optional)</label>
            <input type="text" className="input" placeholder="https://images.unsplash.com/photo-..." value={addForm.image} onChange={(e) => setAddForm({ ...addForm, image: e.target.value })} />
          </div>

          <div style={{ display: 'flex', justifySelf: 'flex-end', gap: '10px' }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setShowAddForm(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary btn-sm">Add Project</button>
          </div>
        </form>
      )}

      {/* Grid of Projects */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
        {projects.map((proj) => (
          <div key={proj.id} className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '0px', overflow: 'hidden' }}>
            
            {/* Project Cover Image */}
            <div style={{ height: '180px', overflow: 'hidden', position: 'relative' }}>
              <img 
                src={proj.image} 
                alt={proj.title} 
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.06)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
              />
              {isLoggedIn && editingId !== proj.id && (
                <div style={{ position: 'absolute', top: '10px', right: '10px', display: 'flex', gap: '6px' }}>
                  <button className="btn btn-secondary btn-sm" style={{ padding: '6px', background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(5px)', border: 'none' }} onClick={() => handleEditClick(proj)}>
                    <Edit size={12} color="white" />
                  </button>
                  <button className="btn btn-danger btn-sm" style={{ padding: '6px', background: 'rgba(239,68,68,0.2)', border: 'none' }} onClick={() => handleDelete(proj.id)}>
                    <Trash2 size={12} color="#ef4444" />
                  </button>
                </div>
              )}
            </div>

            {/* Project Content */}
            <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
              {editingId === proj.id ? (
                <form onSubmit={handleEditSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div>
                    <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Project Title</label>
                    <input type="text" className="input" value={editForm.title} onChange={(e) => setEditForm({ ...editForm, title: e.target.value })} required />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Technologies</label>
                    <input type="text" className="input" value={editForm.tags} onChange={(e) => setEditForm({ ...editForm, tags: e.target.value })} required />
                  </div>

                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2px' }}>
                      <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Description</label>
                      <button 
                        type="button" 
                        className="btn btn-secondary btn-sm"
                        onClick={() => handleAiGenerate('edit')}
                        style={{ padding: '2px 8px', fontSize: '0.7rem', display: 'flex', alignItems: 'center', gap: '2px', border: '1px solid var(--accent)', color: 'var(--accent)' }}
                        disabled={aiLoading}
                      >
                        <Sparkles size={10} />
                        {aiLoading ? 'Enhancing...' : 'AI Enhance 🤖'}
                      </button>
                    </div>
                    <textarea className="textarea" rows="3" value={editForm.description} onChange={(e) => setEditForm({ ...editForm, description: e.target.value })} required></textarea>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                    <input type="text" className="input" placeholder="Repo Link" value={editForm.repoLink} onChange={(e) => setEditForm({ ...editForm, repoLink: e.target.value })} />
                    <input type="text" className="input" placeholder="Demo Link" value={editForm.demoLink} onChange={(e) => setEditForm({ ...editForm, demoLink: e.target.value })} />
                  </div>
                  
                  <input type="text" className="input" placeholder="Image URL" value={editForm.image} onChange={(e) => setEditForm({ ...editForm, image: e.target.value })} />

                  <div style={{ display: 'flex', gap: '6px', justifyContent: 'flex-end', marginTop: '6px' }}>
                    <button type="button" className="btn btn-secondary btn-sm" onClick={() => setEditingId(null)}>Cancel</button>
                    <button type="submit" className="btn btn-primary btn-sm">Save</button>
                  </div>
                </form>
              ) : (
                <>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '8px', fontFamily: 'var(--font-header)' }}>
                    {proj.title}
                  </h3>

                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5, flex: 1, marginBottom: '16px' }}>
                    {proj.description}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
                    {proj.tags.map((tag) => (
                      <span key={tag} className="badge" style={{ fontSize: '0.7rem' }}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div style={{ display: 'flex', gap: '12px', borderTop: '1px solid var(--border-color)', paddingTop: '12px' }}>
                    <a 
                      href={proj.demoLink} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="btn btn-primary btn-sm" 
                      style={{ flex: 1, fontSize: '0.78rem' }}
                      onClick={handleProjectClick}
                    >
                      <ExternalLink size={12} />
                      Live Demo
                    </a>
                    <a 
                      href={proj.repoLink} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="btn btn-secondary btn-sm" 
                      style={{ flex: 1, fontSize: '0.78rem' }}
                      onClick={handleProjectClick}
                    >
                      <Github size={12} />
                      Repository
                    </a>
                  </div>
                </>
              )}
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}
