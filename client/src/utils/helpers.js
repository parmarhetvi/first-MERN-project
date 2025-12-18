// Format date to readable string
export const formatDate = (dateString) => {
  if (!dateString) return 'No date';
  
  const date = new Date(dateString);
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return date.toLocaleDateString('en-US', options);
};

// Format date with time
export const formatDateTime = (dateString) => {
  if (!dateString) return 'No date';
  
  const date = new Date(dateString);
  const options = { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  };
  return date.toLocaleDateString('en-US', options);
};

// Check if deadline is overdue
export const isOverdue = (deadline, completed) => {
  if (!deadline || completed) return false;
  return new Date(deadline) < new Date();
};

// Get days until deadline
export const getDaysUntilDeadline = (deadline) => {
  if (!deadline) return null;
  
  const today = new Date();
  const deadlineDate = new Date(deadline);
  const diffTime = deadlineDate - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  return diffDays;
};

// Validate email format
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Truncate text
export const truncateText = (text, maxLength) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

// Sort tasks by different criteria
export const sortTasks = (tasks, sortBy) => {
  const tasksCopy = [...tasks];
  
  switch (sortBy) {
    case 'createdAt':
      return tasksCopy.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    case 'deadline':
      return tasksCopy.sort((a, b) => {
        if (!a.deadline) return 1;
        if (!b.deadline) return -1;
        return new Date(a.deadline) - new Date(b.deadline);
      });
    
    case 'title':
      return tasksCopy.sort((a, b) => a.title.localeCompare(b.title));
    
    default:
      return tasksCopy;
  }
};

// Filter tasks by status
export const filterTasks = (tasks, filter) => {
  switch (filter) {
    case 'completed':
      return tasks.filter(task => task.completed);
    
    case 'pending':
      return tasks.filter(task => !task.completed);
    
    case 'all':
    default:
      return tasks;
  }
};

// Get task statistics
export const getTaskStats = (tasks) => {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;
  const overdue = tasks.filter(t => isOverdue(t.deadline, t.completed)).length;
  
  return { total, completed, pending, overdue };
};
