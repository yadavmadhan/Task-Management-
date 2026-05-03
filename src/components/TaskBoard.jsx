import React from 'react';
import TaskCard from './TaskCard';
import { STATES, isTaskBlocked } from '../utils/logic';

const TaskBoard = ({ tasks, onTaskClick, onMoveForward }) => {
  return (
    <div className="board">
      {STATES.map(state => (
        <div key={state} className="column">
          <div className="column-header">
            {state} <span>{tasks.filter(t => t.state === state).length}</span>
          </div>
          {tasks
            .filter(t => t.state === state)
            .map(task => (
              <TaskCard 
                key={task.id} 
                task={task} 
                isBlocked={isTaskBlocked(task, tasks)}
                onClick={() => onTaskClick(task)}
                onMoveForward={onMoveForward}
              />
            ))}
        </div>
      ))}
    </div>
  );
};

export default TaskBoard;
