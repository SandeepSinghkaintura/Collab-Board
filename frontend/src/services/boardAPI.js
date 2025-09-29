const API_URL = "http://localhost:5000/api";

const extractData = (response) => {
  if (response.data) return response.data;
  return response;
};

export const boardAPI = {
  // Get all boards
  getBoards: async () => {
    try {
      const response = await fetch(`${API_URL}/boards`);
      if (!response.ok) throw new Error("Failed to fetch boards");
      const json = await response.json();
      return extractData(json);
    } catch (error) {
      console.error("getBoards error:", error);
      return [];
    }
  },

  // Get single board with tasks
  getBoard: async (id) => {
    const response = await fetch(`${API_URL}/boards/${id}`);
    if (!response.ok) throw new Error("Failed to fetch board");
    const json = await response.json();
    return extractData(json);
  },

  // Create board
  createBoard: async (boardData) => {
    const response = await fetch(`${API_URL}/boards`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(boardData),
    });
    if (!response.ok) throw new Error("Failed to create board");
    const json = await response.json();
    return extractData(json);
  },

  // Update board
  updateBoard: async (id, boardData) => {
    const response = await fetch(`${API_URL}/boards/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(boardData),
    });
    if (!response.ok) throw new Error("Failed to update board");
    const json = await response.json();
    return extractData(json);
  },

  // Delete board
  deleteBoard: async (id) => {
    const response = await fetch(`${API_URL}/boards/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) throw new Error("Failed to delete board");
    return response.json();
  },
};

// Task API (updated for boards)
export const taskAPI = {
  // Get all tasks for a board
  getTasks: async (boardId) => {
    try {
      const response = await fetch(`${API_URL}/boards/${boardId}/tasks`);
      if (!response.ok) throw new Error("Failed to fetch tasks");
      const json = await response.json();
      return extractData(json);
    } catch (error) {
      console.error("getTasks error:", error);
      return [];
    }
  },

  // Get single task
  getTask: async (boardId, taskId) => {
    const response = await fetch(
      `${API_URL}/boards/${boardId}/tasks/${taskId}`
    );
    if (!response.ok) throw new Error("Failed to fetch task");
    const json = await response.json();
    return extractData(json);
  },

  // Create task
  createTask: async (boardId, taskData) => {
    const response = await fetch(`${API_URL}/boards/${boardId}/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(taskData),
    });
    if (!response.ok) throw new Error("Failed to create task");
    const json = await response.json();
    return extractData(json);
  },

  // Update task
  updateTask: async (boardId, taskId, taskData) => {
    const response = await fetch(
      `${API_URL}/boards/${boardId}/tasks/${taskId}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(taskData),
      }
    );
    if (!response.ok) throw new Error("Failed to update task");
    const json = await response.json();
    return extractData(json);
  },

  // Delete task
  deleteTask: async (boardId, taskId) => {
    const response = await fetch(
      `${API_URL}/boards/${boardId}/tasks/${taskId}`,
      {
        method: "DELETE",
      }
    );
    if (!response.ok) throw new Error("Failed to delete task");
    return response.json();
  },
};
