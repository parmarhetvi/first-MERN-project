import React, { useState } from 'react';

const TaskForm = ({ onTaskCreated }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [deadlineDate, setDeadlineDate] = useState('');
  const [deadlineTime, setDeadlineTime] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    // Combine date and time into ISO string
    let deadline = '';
    if (deadlineDate) {
      if (deadlineTime) {
        deadline = `${deadlineDate}T${deadlineTime}:00`;
      } else {
        deadline = `${deadlineDate}T23:59:59`; // Default to end of day if no time specified
      }
    }

    onTaskCreated({ 
      title, 
      description, 
      deadline: deadline || null 
    });
    
    setTitle('');
    setDescription('');
    setDeadlineDate('');
    setDeadlineTime('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-slate-800 p-6 rounded-lg shadow-lg mb-6">
      <h2 className="text-xl font-semibold mb-4">Add New Task</h2>
      
      <input
        type="text"
        placeholder="Task title *"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full bg-slate-700 text-white px-4 py-3 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        required
      />
      
      <textarea
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full bg-slate-700 text-white px-4 py-3 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
        rows="3"
      />
      
      {/* Date and Time Section */}
      <div className="mb-4">
        <label className="block text-gray-300 mb-2 text-sm font-medium">
          📅 Deadline (Optional)
        </label>
        
        <div className="grid grid-cols-2 gap-3">
          {/* Date Input */}
          <div>
            <label className="block text-gray-400 text-xs mb-1">Date</label>
            <input
              type="date"
              value={deadlineDate}
              onChange={(e) => setDeadlineDate(e.target.value)}
              className="w-full bg-slate-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          {/* Time Input */}
          <div>
            <label className="block text-gray-400 text-xs mb-1">Time</label>
            <input
              type="time"
              value={deadlineTime}
              onChange={(e) => setDeadlineTime(e.target.value)}
              disabled={!deadlineDate}
              className="w-full bg-slate-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            />
          </div>
        </div>
        
        {deadlineDate && !deadlineTime && (
          <p className="text-gray-500 text-xs mt-2">
            ⏰ No time selected - will default to end of day (11:59 PM)
          </p>
        )}
      </div>
      
      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200"
      >
        Add Task
      </button>
    </form>
  );
};

export default TaskForm;
