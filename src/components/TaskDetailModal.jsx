import React from 'react';
import { STATES, isTaskBlocked } from '../utils/logic';

const TaskDetailModal = ({ task, history, onClose, onMoveForward, allTasks }) => {
  const nextState = STATES[STATES.indexOf(task.state) + 1];
  const isBlocked = isTaskBlocked(task, allTasks);

  const getDependencyTitle = (id) => {
    const dep = allTasks.find(t => t.id === id);
    return dep ? dep.title : 'Unknown Task';
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="glass modal premium-shadow fade-in" onClick={e => e.stopPropagation()} style={{ maxWidth: '800px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1.5rem' }}>
          <div>
            <h2 style={{ fontSize: '1.75rem' }}>{task.title}</h2>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              ID: {task.id.slice(0, 8)}... | Owner: @{task.owner}
            </div>
          </div>
          <span className="badge badge-primary" style={{ background: 'var(--accent)', color: 'white' }}>{task.state}</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem' }}>
          <div>
            <section style={{ marginBottom: '2rem' }}>
              <h4 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem', textTransform: 'uppercase', fontSize: '0.75rem' }}>Description</h4>
              <p style={{ lineHeight: '1.6' }}>{task.description || 'No description provided.'}</p>
            </section>

            {task.dependencies && task.dependencies.length > 0 && (
              <section style={{ marginBottom: '2rem' }}>
                <h4 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem', textTransform: 'uppercase', fontSize: '0.75rem' }}>Dependencies</h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {task.dependencies.map(depId => (
                    <li key={depId} className="badge badge-blocked">
                      {getDependencyTitle(depId)}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section>
              <h4 style={{ color: 'var(--text-secondary)', marginBottom: '1rem', textTransform: 'uppercase', fontSize: '0.75rem' }}>Audit History</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '200px', overflowY: 'auto', paddingRight: '0.5rem' }}>
                {history.map(log => (
                  <div key={log.id} style={{ fontSize: '0.8rem', padding: '0.75rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', borderLeft: '2px solid var(--accent)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                      <strong style={{ color: 'var(--accent-light)' }}>{log.field.toUpperCase()} CHANGE</strong>
                      <span style={{ opacity: 0.5 }}>{new Date(log.timestamp).toLocaleString()}</span>
                    </div>
                    <div>
                      {log.oldValue ? (
                        <>Modified from <span style={{ textDecoration: 'line-through', opacity: 0.6 }}>{log.oldValue}</span> to <strong>{log.newValue}</strong></>
                      ) : (
                        <>Initial <strong>{log.newValue}</strong></>
                      )}
                    </div>
                    <div style={{ opacity: 0.5, fontSize: '0.7rem', marginTop: '0.25rem' }}>Modified by {log.userId}</div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div style={{ borderLeft: '1px solid var(--border-glass)', paddingLeft: '2rem' }}>
             <h4 style={{ color: 'var(--text-secondary)', marginBottom: '1rem', textTransform: 'uppercase', fontSize: '0.75rem' }}>Actions</h4>
             
             {!isBlocked && nextState ? (
               <button 
                 className="btn btn-primary" 
                 style={{ width: '100%' }}
                 onClick={() => onMoveForward(nextState)}
               >
                 Advance to {nextState}
               </button>
             ) : isBlocked ? (
               <div style={{ padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', borderRadius: '8px', fontSize: '0.85rem', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                 <strong>Blocked:</strong> This task cannot proceed until all dependencies are completed.
               </div>
             ) : (
               <div style={{ textAlign: 'center', opacity: 0.5 }}>
                 No further actions available.
               </div>
             )}

             <button 
               className="btn" 
               style={{ width: '100%', marginTop: '1rem', background: 'transparent', border: '1px solid var(--border-glass)' }}
               onClick={onClose}
             >
               Close
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskDetailModal;
