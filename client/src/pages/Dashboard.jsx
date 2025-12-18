import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { logout } from '../services/authService';
import { getTasks, createTask, updateTask, deleteTask } from '../services/taskService';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import FilterButtons from '../components/FilterButtons';
import SortDropdown from '../components/SortDropdown';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('createdAt');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const email = localStorage.getItem('email');

  useEffect(() => {
    fetchTasks();
  }, []);

  useEffect(() => {
    applyFilterAndSort();
  }, [tasks, filter, sort]);

  const fetchTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
      if (error.response?.status === 401) {
        handleLogout();
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (taskData) => {
    try {
      const newTask = await createTask(taskData);
      setTasks([newTask, ...tasks]);
    } catch (error) {
      alert('Error creating task');
    }
  };

  const handleUpdateTask = async (id, taskData) => {
    try {
      const updatedTask = await updateTask(id, taskData);
      setTasks(tasks.map((task) => (task._id === id ? updatedTask : task)));
    } catch (error) {
      alert('Error updating task');
    }
  };

  const handleDeleteTask = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await deleteTask(id);
        setTasks(tasks.filter((task) => task._id !== id));
      } catch (error) {
        alert('Error deleting task');
      }
    }
  };

  const applyFilterAndSort = () => {
    let filtered = [...tasks];

    // Apply filter
    if (filter === 'completed') {
      filtered = filtered.filter((task) => task.completed);
    } else if (filter === 'pending') {
      filtered = filtered.filter((task) => !task.completed);
    }

    // Apply sort
    filtered.sort((a, b) => {
      if (sort === 'createdAt') {
        return new Date(b.createdAt) - new Date(a.createdAt);
      } else if (sort === 'deadline') {
        if (!a.deadline) return 1;
        if (!b.deadline) return -1;
        return new Date(a.deadline) - new Date(b.deadline);
      } else if (sort === 'title') {
        return a.title.localeCompare(b.title);
      }
      return 0;
    });

    setFilteredTasks(filtered);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <p className="text-white text-xl">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">My Tasks</h1>
            <p className="text-gray-400 mt-1">Welcome, {email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg transition"
          >
            Logout
          </button>
        </div>

        {/* Task Form */}
        <TaskForm onTaskCreated={handleCreateTask} />

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-slate-800 p-4 rounded-lg text-center">
            <p className="text-gray-400 text-sm">Total</p>
            <p className="text-2xl font-bold text-white">{tasks.length}</p>
          </div>
          <div className="bg-slate-800 p-4 rounded-lg text-center">
            <p className="text-gray-400 text-sm">Pending</p>
            <p className="text-2xl font-bold text-yellow-400">
              {tasks.filter((t) => !t.completed).length}
            </p>
          </div>
          <div className="bg-slate-800 p-4 rounded-lg text-center">
            <p className="text-gray-400 text-sm">Completed</p>
            <p className="text-2xl font-bold text-green-400">
              {tasks.filter((t) => t.completed).length}
            </p>
          </div>
        </div>

        {/* Filter and Sort */}
        <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
          <FilterButtons currentFilter={filter} onFilterChange={setFilter} />
          <SortDropdown currentSort={sort} onSortChange={setSort} />
        </div>

        {/* Task List */}
        <TaskList
          tasks={filteredTasks}
          onUpdate={handleUpdateTask}
          onDelete={handleDeleteTask}
        />
      </div>
    </div>
  );
};

export default Dashboard;
