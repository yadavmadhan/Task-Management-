import React, { useState, useEffect } from 'react';
import TaskBoard from './components/TaskBoard';
import CreateTaskModal from './components/CreateTaskModal';
import TaskDetailModal from './components/TaskDetailModal';
import { createAuditLog, STATES, canMoveForward } from './utils/logic';

const App = () => {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  });

  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('history');
    return saved ? JSON.parse(saved) : [];
  });

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    localStorage.setItem('history', JSON.stringify(history));
  }, [tasks, history]);

  const addTask = (taskData) => {
    const newTask = {
      id: crypto.randomUUID(),
      state: 'Created',
      createdAt: new Date().toISOString(),
      ...taskData
    };
    setTasks([...tasks, newTask]);
    const log = createAuditLog(newTask.id, 'task', null, 'created');
    setHistory([...history, log]);
    setIsCreateModalOpen(false);
  };

  const updateTaskState = (taskId, nextState) => {
    const task = tasks.find(t => t.id === taskId);
    if (canMoveForward(task.state, nextState)) {
      const oldState = task.state;
      const updatedTasks = tasks.map(t => 
        t.id === taskId ? { ...t, state: nextState } : t
      );
      setTasks(updatedTasks);
      
      const log = createAuditLog(taskId, 'state', oldState, nextState);
      setHistory([...history, log]);
    } else {
      alert(`Invalid transition from ${task.state} to ${nextState}`);
    }
  };

  return (
    <div className="container">
      <header className="header fade-in">
        <div className="brand">Task Management</div>
        <button className="btn btn-primary" onClick={() => setIsCreateModalOpen(true)}>
          New Task
        </button>
      </header>

      <main>
        <div className="stats-grid fade-in">
          <div className="glass stat-card">
            <div className="stat-label">Total Tasks</div>
            <div className="stat-value">{tasks.length}</div>
          </div>
          <div className="glass stat-card">
            <div className="stat-label">Important</div>
            <div className="stat-value">{tasks.filter(t => t.priority.important).length}</div>
          </div>
          <div className="glass stat-card">
            <div className="stat-label">Urgent</div>
            <div className="stat-value">{tasks.filter(t => t.priority.urgent).length}</div>
          </div>
          <div className="glass stat-card">
            <div className="stat-label">Done</div>
            <div className="stat-value">{tasks.filter(t => t.state === 'Done').length}</div>
          </div>
        </div>

        <TaskBoard 
          tasks={tasks} 
          onTaskClick={setSelectedTask}
          onMoveForward={updateTaskState}
        />
      </main>

      {isCreateModalOpen && (
        <CreateTaskModal 
          onClose={() => setIsCreateModalOpen(false)} 
          onAdd={addTask}
          existingTasks={tasks}
        />
      )}

      {selectedTask && (
        <TaskDetailModal 
          task={selectedTask}
          history={history.filter(h => h.taskId === selectedTask.id)}
          onClose={() => setSelectedTask(null)}
          onMoveForward={(state) => {
            updateTaskState(selectedTask.id, state);
            setSelectedTask(prev => ({ ...prev, state }));
          }}
          allTasks={tasks}
        />
      )}
    </div>
  );
};

export default App;
