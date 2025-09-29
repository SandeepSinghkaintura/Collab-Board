import React, { useState, useEffect } from "react";
import { Plus, Folder } from "lucide-react";
import BoardList from "./components/BoardList";
import BoardForm from "./components/BoardForm";
import BoardView from "./components/BoardView";
import { boardAPI } from "./services/boardAPI";

export default function App() {
  const [boards, setBoards] = useState([]);
  const [selectedBoard, setSelectedBoard] = useState(null);
  const [showBoardForm, setShowBoardForm] = useState(false);
  const [editingBoard, setEditingBoard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadBoards();
  }, []);

  const loadBoards = async () => {
    try {
      setLoading(true);
      const response = await boardAPI.getBoards();
      const boardsData = response.data || response;
      setBoards(Array.isArray(boardsData) ? boardsData : []);
      setError(null);
    } catch (err) {
      setError("Failed to load boards. Please try again.");
      console.error(err);
      setBoards([]);
    } finally {
      setLoading(false);
    }
  };

  const handleBoardSubmit = async (formData) => {
    try {
      if (editingBoard) {
        await boardAPI.updateBoard(editingBoard._id, formData);
      } else {
        await boardAPI.createBoard(formData);
      }
      await loadBoards();
      setShowBoardForm(false);
      setEditingBoard(null);
      setError(null);
    } catch (err) {
      setError("Failed to save board. Please try again.");
      console.error(err);
    }
  };

  const handleBoardEdit = (board) => {
    setEditingBoard(board);
    setShowBoardForm(true);
  };

  const handleBoardDelete = async (boardId) => {
    if (
      !window.confirm(
        "Are you sure? This will delete the board and all its tasks."
      )
    )
      return;

    try {
      await boardAPI.deleteBoard(boardId);
      await loadBoards();
      setError(null);
    } catch (err) {
      setError("Failed to delete board. Please try again.");
      console.error(err);
    }
  };

  const handleSelectBoard = (board) => {
    setSelectedBoard(board);
  };

  const handleBackToBoards = () => {
    setSelectedBoard(null);
    loadBoards(); // Refresh boards list
  };

  const handleBoardFormCancel = () => {
    setShowBoardForm(false);
    setEditingBoard(null);
  };

  // If a board is selected, show BoardView
  if (selectedBoard) {
    return <BoardView board={selectedBoard} onBack={handleBackToBoards} />;
  }

  // Otherwise show the boards list
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Folder size={32} className="text-blue-600" />
              <h1 className="text-4xl font-bold text-gray-900">My Boards</h1>
            </div>
            <p className="text-gray-600 mt-1">
              Organize your tasks into boards
            </p>
          </div>
          <button
            onClick={() => setShowBoardForm(true)}
            className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg font-medium"
          >
            <Plus size={20} />
            New Board
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        <BoardList
          boards={boards}
          onSelectBoard={handleSelectBoard}
          onEdit={handleBoardEdit}
          onDelete={handleBoardDelete}
          loading={loading}
        />

        {showBoardForm && (
          <BoardForm
            board={editingBoard}
            onSubmit={handleBoardSubmit}
            onCancel={handleBoardFormCancel}
          />
        )}
      </div>
    </div>
  );
}
