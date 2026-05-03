import React, { useState } from 'react';

const CreateTaskModal = ({ onClose, onAdd, existingTasks }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    owner: '',
    dueDate: '',
    priority: { important: false, urgent: false },
    dependencies: []
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.owner || !formData.dueDate) return;
    onAdd(formData);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="glass modal premium-shadow fade-in" onClick={e => e.stopPropagation()}>
        <h2 style={{ marginBottom: '2rem' }}>Initialize New Task</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Task Title</label>
            <input 
              type="text" 
              placeholder="What needs to be done?" 
              value={formData.title}
              onChange={e => setFormData({...formData, title: e.target.value})}
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea 
              rows="3" 
              placeholder="Details and objectives..."
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label>Owner</label>
              <input 
                type="text" 
                placeholder="Username" 
                value={formData.owner}
                onChange={e => setFormData({...formData, owner: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <label>Due Date</label>
              <input 
                type="date" 
                value={formData.dueDate}
                onChange={e => setFormData({...formData, dueDate: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Priority Matrix</label>
            <div className="priority-switches">
              <label className="switch">
                <input 
                  type="checkbox" 
                  checked={formData.priority.important}
                  onChange={e => setFormData({
                    ...formData, 
                    priority: { ...formData.priority, important: e.target.checked }
                  })}
                />
                Important
              </label>
              <label className="switch">
                <input 
                  type="checkbox" 
                  checked={formData.priority.urgent}
                  onChange={e => setFormData({
                    ...formData, 
                    priority: { ...formData.priority, urgent: e.target.checked }
                  })}
                />
                Urgent
              </label>
            </div>
          </div>

          <div className="form-group">
            <label>Dependencies</label>
            <select 
              multiple 
              value={formData.dependencies}
              onChange={e => setFormData({
                ...formData, 
                dependencies: Array.from(e.target.selectedOptions, option => option.value)
              })}
              style={{ height: '80px' }}
            >
              {existingTasks.map(t => (
                <option key={t.id} value={t.id}>{t.title}</option>
              ))}
            </select>
            <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
              Hold Ctrl/Cmd to select multiple
            </p>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
            <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Create Task</button>
            <button type="button" className="btn" style={{ background: 'transparent', border: '1px solid var(--border-glass)' }} onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTaskModal;
