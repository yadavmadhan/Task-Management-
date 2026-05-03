export const STATES = ['Created', 'Assigned', 'In Progress', 'Review', 'Done'];

export const canMoveForward = (currentState, nextState) => {
  const currentIndex = STATES.indexOf(currentState);
  const nextIndex = STATES.indexOf(nextState);
  return nextIndex === currentIndex + 1;
};

export const isTaskBlocked = (task, allTasks) => {
  if (!task.dependencies || task.dependencies.length === 0) return false;
  
  return task.dependencies.some(depId => {
    const dependency = allTasks.find(t => t.id === depId);
    return dependency && dependency.state !== 'Done';
  });
};

export const getPriorityLabel = (priority) => {
  if (priority.important && priority.urgent) return 'Critical';
  if (priority.important) return 'Important';
  if (priority.urgent) return 'Urgent';
  return 'Normal';
};

export const createAuditLog = (taskId, field, oldValue, newValue, userId = 'System') => {
  return {
    id: crypto.randomUUID(),
    taskId,
    field,
    oldValue,
    newValue,
    timestamp: new Date().toISOString(),
    userId
  };
};
