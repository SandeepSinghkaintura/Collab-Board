import React from 'react';
import { Calendar, ChevronRight, Trash2, Edit2 } from 'lucide-react';
import { formatDate } from '../utils/helpers';

export default function BoardList({ boards, onSelectBoard, onEdit, onDelete, loading }) {
  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <p className="text-gray-500 mt-2">Loading boards...</p>
      </div>
    );
  }

  if (boards.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-lg shadow">
        <p className="text-gray-500 text-lg">No boards yet</p>
        <p className="text-gray-400 text-sm mt-1">Click "New Board" to get started</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {boards.map((board) => (
        <div
          key={board._id}
          className="bg-white rounded-lg shadow p-5 hover:shadow-lg transition-all border border-gray-200 cursor-pointer group"
        >
          <div className="flex justify-between items-start mb-3">
            <div className="flex-1" onClick={() => onSelectBoard(board)}>
              <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                {board.name}
              </h3>
              <div className="flex items-center text-sm text-gray-500 mt-2">
                <Calendar size={14} className="mr-1" />
                {formatDate(board.createdAt)}
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit(board);
                }}
                className="text-blue-600 hover:text-blue-800 p-1"
                title="Edit board"
              >
                <Edit2 size={16} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(board._id);
                }}
                className="text-red-600 hover:text-red-800 p-1"
                title="Delete board"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
          
          <button
            onClick={() => onSelectBoard(board)}
            className="w-full mt-4 flex items-center justify-between text-blue-600 hover:text-blue-800 font-medium text-sm"
          >
            <span>Open Board</span>
            <ChevronRight size={18} />
          </button>
        </div>
      ))}
    </div>
  );
}