import React, { useState, useEffect } from 'react';
import { ArrowLeft, Plus } from 'lucide-react';
import TaskList from './TaskList';
import TaskForm from './TaskForm';
import { taskAPI } from '../services/boardAPI.js';

export default function BoardView({ board, onBack }) {
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (board?._id) {
      loadTasks();
    }
  }, [board]);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const response = await taskAPI.getTasks(board._id);
      const tasksData = response.data || response;
      setTasks(Array.isArray(tasksData) ? tasksData : []);
      setError(null);
    } catch (err) {
      setError('Failed to load tasks. Please try again.');
      console.error(err);
      setTasks([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (formData) => {
    try {
      if (editingTask) {
        await taskAPI.updateTask(board._id, editingTask._id, formData);
      } else {
        await taskAPI.createTask(board._id, formData);
      }
      await loadTasks();
      setShowForm(false);
      setEditingTask(null);
      setError(null);
    } catch (err) {
      setError('Failed to save task. Please try again.');
      console.error(err);
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleDelete = async (taskId) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    
    try {
      await taskAPI.deleteTask(board._id, taskId);
      await loadTasks();
    } catch (err) {
      setError('Failed to delete task. Please try again.');
      console.error(err);
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Boards
          </button>
        </div>

        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">{board.name}</h1>
            <p className="text-gray-600 mt-1">Manage tasks for this board</p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg font-medium"
          >
            <Plus size={20} />
            Add Task
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        <TaskList
          tasks={tasks}
          onEdit={handleEdit}
          onDelete={handleDelete}
          loading={loading}
        />

        {showForm && (
          <TaskForm
            task={editingTask}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
          />
        )}
      </div>
    </div>
  );
}