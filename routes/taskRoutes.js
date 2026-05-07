const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const roleMiddleware = require("../middleware/roleMiddleware");

const {
    createTask,
    getTasks,
    updateTask,
    deleteTask,
    updateTaskStatus,
    addComment,
} = require("../controllers/taskController");

// Create Task
router.post(
    "/",
    authMiddleware,
    roleMiddleware("admin", "manager"),
    createTask
);

// Get All Tasks
router.get(
    "/",
    authMiddleware,
    getTasks
);

// Update Task
router.put(
    "/:id",
    authMiddleware,
    updateTask
);

// Update Status
router.patch(
    "/:id/status",
    authMiddleware,
    updateTaskStatus
);

// Add Comment
router.post(
    "/:id/comment",
    authMiddleware,
    addComment
);

// Delete Task
router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    deleteTask
);

module.exports = router;