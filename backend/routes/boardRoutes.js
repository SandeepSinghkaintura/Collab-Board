const express = require("express");
const router = express.Router();
const {
  getBoards,
  getBoard,
  createBoard,
  updateBoard,
  deleteBoard,
} = require("../controllers/boardController");

// Import task routes
const taskRoutes = require("./taskRoutes");

// Re-route into task routes
router.use("/:boardId/tasks", taskRoutes);

router.route("/").get(getBoards).post(createBoard);

router.route("/:id").get(getBoard).put(updateBoard).delete(deleteBoard);

module.exports = router;
