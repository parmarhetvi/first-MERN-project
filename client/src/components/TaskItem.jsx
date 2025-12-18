import React, { useState } from 'react';

const TaskItem = ({ task, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [deadlineDate, setDeadlineDate] = useState(
    task.deadline ? task.deadline.split('T')[0] : ''
  );
  const [deadlineTime, setDeadlineTime] = useState(
    task.deadline ? task.deadline.split('T')[1]?.substring(0, 5) : ''
  );

  const handleUpdate = () => {
    let deadline = '';
    if (deadlineDate) {
      if (deadlineTime) {
        deadline = `${deadlineDate}T${deadlineTime}:00`;
      } else {
        deadline = `${deadlineDate}T23:59:59`;
      }
    }
    
    onUpdate(task._id, { title, description, deadline: deadline || null, completed: task.completed });
    setIsEditing(false);
  };

  const toggleComplete = () => {
    onUpdate(task._id, { ...task, completed: !task.completed });
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'No deadline';
    return new Date(dateString).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const formatDateTime = (dateString) => {
    if (!dateString) return 'No deadline';
    const date = new Date(dateString);
    return date.toLocaleString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  // Check deadline status
  const getDeadlineStatus = () => {
    if (!task.deadline || task.completed) return null;
    
    const now = new Date();
    const deadlineDate = new Date(task.deadline);
    const diffTime = deadlineDate - now;
    const diffHours = Math.ceil(diffTime / (1000 * 60 * 60));
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffTime < 0) {
      const hoursOverdue = Math.abs(Math.floor(diffTime / (1000 * 60 * 60)));
      if (hoursOverdue < 24) {
        return { text: `Overdue by ${hoursOverdue}h`, color: 'text-red-500', bg: 'bg-red-500/10', icon: '⚠️' };
      }
      return { text: `Overdue by ${Math.abs(diffDays)} day(s)`, color: 'text-red-500', bg: 'bg-red-500/10', icon: '⚠️' };
    } else if (diffHours < 2) {
      return { text: 'Due Very Soon!', color: 'text-red-400', bg: 'bg-red-400/10', icon: '🚨' };
    } else if (diffHours < 6) {
      return { text: `Due in ${diffHours}h`, color: 'text-orange-500', bg: 'bg-orange-500/10', icon: '🔥' };
    } else if (diffDays === 0) {
      return { text: 'Due Today!', color: 'text-orange-500', bg: 'bg-orange-500/10', icon: '🔥' };
    } else if (diffDays === 1) {
      return { text: 'Due Tomorrow', color: 'text-yellow-500', bg: 'bg-yellow-500/10', icon: '⏰' };
    } else if (diffDays <= 3) {
      return { text: `Due in ${diffDays} days`, color: 'text-yellow-400', bg: 'bg-yellow-400/10', icon: '📅' };
    } else if (diffDays <= 7) {
      return { text: `Due in ${diffDays} days`, color: 'text-blue-400', bg: 'bg-blue-400/10', icon: '📆' };
    }
    return null;
  };

  const deadlineStatus = getDeadlineStatus();

  if (isEditing) {
    return (
      <div className="bg-slate-800 p-4 rounded-lg mb-3 border border-slate-700">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full bg-slate-700 text-white px-3 py-2 rounded mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Task title"
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full bg-slate-700 text-white px-3 py-2 rounded mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          rows="2"
          placeholder="Description (optional)"
        />
        
        <div className="grid grid-cols-2 gap-2 mb-3">
          <div>
            <label className="block text-gray-400 text-xs mb-1">Date</label>
            <input
              type="date"
              value={deadlineDate}
              onChange={(e) => setDeadlineDate(e.target.value)}
              className="w-full bg-slate-700 text-white px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-gray-400 text-xs mb-1">Time</label>
            <input
              type="time"
              value={deadlineTime}
              onChange={(e) => setDeadlineTime(e.target.value)}
              disabled={!deadlineDate}
              className="w-full bg-slate-700 text-white px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
            />
          </div>
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={handleUpdate}
            className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded transition"
          >
            Save
          </button>
          <button
            onClick={() => setIsEditing(false)}
            className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-2 rounded transition"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-slate-800 p-4 rounded-lg mb-3 border ${
      deadlineStatus?.color === 'text-red-500' ? 'border-red-500/50' : 'border-slate-700'
    } hover:border-slate-600 transition ${task.completed ? 'opacity-60' : ''}`}>
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={toggleComplete}
          className="mt-1 w-5 h-5 cursor-pointer accent-blue-600"
        />
        <div className="flex-1">
          <h3 className={`text-lg font-semibold ${task.completed ? 'line-through text-gray-500' : 'text-white'}`}>
            {task.title}
          </h3>
          {task.description && (
            <p className="text-gray-400 text-sm mt-1">{task.description}</p>
          )}
          
          {/* Deadline Status Badge */}
          {deadlineStatus && (
            <div className={`inline-flex items-center gap-1 ${deadlineStatus.bg} ${deadlineStatus.color} px-3 py-1 rounded-full text-xs font-semibold mt-2`}>
              <span>{deadlineStatus.icon}</span>
              <span>{deadlineStatus.text}</span>
            </div>
          )}
          
          <div className="flex flex-wrap gap-4 mt-2 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <span>📅</span>
              <span>Deadline: {formatDateTime(task.deadline)}</span>
            </span>
            <span className="flex items-center gap-1">
              <span>🕒</span>
              <span>Created: {formatDate(task.createdAt)}</span>
            </span>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setIsEditing(true)}
            className="text-blue-400 hover:text-blue-300 transition px-2 py-1"
            title="Edit task"
          >
            ✏️
          </button>
          <button
            onClick={() => onDelete(task._id)}
            className="text-red-400 hover:text-red-300 transition px-2 py-1"
            title="Delete task"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
