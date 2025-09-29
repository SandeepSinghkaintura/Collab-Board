const Board = require("../models/Board");
const Task = require("../models/Task");

// @desc    Get all boards
// @route   GET /api/boards
// @access  Public
exports.getBoards = async (req, res) => {
  try {
    const boards = await Board.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: boards.length,
      data: boards,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Server Error: " + error.message,
    });
  }
};

// @desc    Get single board with tasks
// @route   GET /api/boards/:id
// @access  Public
exports.getBoard = async (req, res) => {
  try {
    const board = await Board.findById(req.params.id);

    if (!board) {
      return res.status(404).json({
        success: false,
        error: "Board not found",
      });
    }

    // Get all tasks for this board
    const tasks = await Task.find({ board: req.params.id }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      data: {
        ...board.toObject(),
        tasks: tasks,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Server Error: " + error.message,
    });
  }
};

// @desc    Create new board
// @route   POST /api/boards
// @access  Public
exports.createBoard = async (req, res) => {
  try {
    const board = await Board.create(req.body);

    res.status(201).json({
      success: true,
      data: board,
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

// @desc    Update board
// @route   PUT /api/boards/:id
// @access  Public
exports.updateBoard = async (req, res) => {
  try {
    const board = await Board.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!board) {
      return res.status(404).json({
        success: false,
        error: "Board not found",
      });
    }

    res.status(200).json({
      success: true,
      data: board,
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

// @desc    Delete board and all its tasks
// @route   DELETE /api/boards/:id
// @access  Public
exports.deleteBoard = async (req, res) => {
  try {
    const board = await Board.findById(req.params.id);

    if (!board) {
      return res.status(404).json({
        success: false,
        error: "Board not found",
      });
    }

    // Delete all tasks associated with this board
    await Task.deleteMany({ board: req.params.id });

    // Delete the board
    await board.deleteOne();

    res.status(200).json({
      success: true,
      message: "Board and all associated tasks deleted successfully",
      data: {},
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Server Error: " + error.message,
    });
  }
};
