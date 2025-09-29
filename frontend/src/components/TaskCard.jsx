import React from 'react';
import { Edit2, Trash2 } from 'lucide-react';
import { getPriorityColor, getStatusColor, formatDate, getStatusLabel } from '../utils/helpers';
// import "../style/TaskCard.css";

export default function TaskCard({ task, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-lg shadow p-4 hover:shadow-md transition-shadow border border-gray-200">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-lg font-semibold text-gray-900 flex-1">{task.title}</h3>
        <div className="flex gap-2 ml-2">
          <button
            onClick={() => onEdit(task)}
            className="text-blue-600 hover:text-blue-800 transition-colors"
            title="Edit task"
          >
            <Edit2 size={18} />
          </button>
          <button
            onClick={() => onDelete(task._id)}
            className="text-red-600 hover:text-red-800 transition-colors"
            title="Delete task"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
      
      {task.description && (
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{task.description}</p>
      )}
      
      <div className="flex flex-wrap gap-2 mb-3">
        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(task.status)}`}>
          {getStatusLabel(task.status)}
        </span>
        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getPriorityColor(task.priority)}`}>
          {task.priority.toUpperCase()}
        </span>
      </div>
      
      <div className="flex justify-between items-center text-sm text-gray-500">
        <span className="flex items-center">
          {task.assignedTo ? (
            <>
              <span className="w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs mr-2">
                {task.assignedTo.charAt(0).toUpperCase()}
              </span>
              {task.assignedTo}
            </>
          ) : (
            <span className="text-gray-400">Unassigned</span>
          )}
        </span>
        {task.dueDate && (
          <span className="text-xs">Due: {formatDate(task.dueDate)}</span>
        )}
      </div>
    </div>
  );
}
