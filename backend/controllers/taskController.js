const Task = require("../models/Task");

// @desc    Get all tasks for a board
// @route   GET /api/boards/:boardId/tasks
// @access  Public
exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ board: req.params.boardId }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Server Error: " + error.message,
    });
  }
};

// @desc    Get single task
// @route   GET /api/boards/:boardId/tasks/:id
// @access  Public
exports.getTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        error: "Task not found",
      });
    }

    // Verify task belongs to the board
    if (task.board.toString() !== req.params.boardId) {
      return res.status(404).json({
        success: false,
        error: "Task not found in this board",
      });
    }

    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Server Error: " + error.message,
    });
  }
};

// @desc    Create new task
// @route   POST /api/boards/:boardId/tasks
// @access  Public
exports.createTask = async (req, res) => {
  try {
    // Add boardId to the task data
    const taskData = {
      ...req.body,
      board: req.params.boardId,
    };

    const task = await Task.create(taskData);

    res.status(201).json({
      success: true,
      data: task,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        success: false,
        error: messages,
      });
    }

    res.status(500).json({
      success: false,
      error: "Server Error: " + error.message,
    });
  }
};

// @desc    Update task
// @route   PUT /api/boards/:boardId/tasks/:id
// @access  Public
exports.updateTask = async (req, res) => {
  try {
    let task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        error: "Task not found",
      });
    }

    // Verify task belongs to the board
    if (task.board.toString() !== req.params.boardId) {
      return res.status(404).json({
        success: false,
        error: "Task not found in this board",
      });
    }

    task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        success: false,
        error: messages,
      });
    }

    res.status(500).json({
      success: false,
      error: "Server Error: " + error.message,
    });
  }
};

// @desc    Delete task
// @route   DELETE /api/boards/:boardId/tasks/:id
// @access  Public
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        error: "Task not found",
      });
    }

    // Verify task belongs to the board
    if (task.board.toString() !== req.params.boardId) {
      return res.status(404).json({
        success: false,
        error: "Task not found in this board",
      });
    }

    await task.deleteOne();

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
      data: {},
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Server Error: " + error.message,
    });
  }
};
