import React from 'react';
import { STATES } from '../utils/logic';

const TaskCard = ({ task, isBlocked, onClick, onMoveForward }) => {
  const nextState = STATES[STATES.indexOf(task.state) + 1];

  return (
    <div className={`glass task-card fade-in ${isBlocked ? 'blocked' : ''}`} onClick={onClick}>
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
        {task.priority.important && <span className="badge badge-important">Important</span>}
        {task.priority.urgent && <span className="badge badge-urgent">Urgent</span>}
        {isBlocked && <span className="badge badge-blocked">Blocked</span>}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
        <span>@{task.owner}</span>
        <span>{new Date(task.dueDate).toLocaleDateString()}</span>
      </div>

      {!isBlocked && nextState && (
        <button 
          className="btn btn-primary" 
          style={{ width: '100%', marginTop: '1rem', padding: '0.5rem', fontSize: '0.8rem' }}
          onClick={(e) => {
            e.stopPropagation();
            onMoveForward(task.id, nextState);
          }}
        >
          Move to {nextState}
        </button>
      )}
    </div>
  );
};

export default TaskCard;
