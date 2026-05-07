const Task = require("../models/Task");

exports.createTask = async (req, res) => {
    try {
        const { title, description, status, assignedTo } = req.body;

        const task = await Task.create({
            title,
            description,
            status,
            assignedTo,
            createdBy: req.user.id,
        });

        res.status(201).json(task);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

exports.getTasks = async (req, res) => {
    try {
        const tasks = await Task.find()
            .populate("assignedTo", "name email role")
            .populate("createdBy", "name")
            .populate("comments.user", "name");

        res.json(tasks);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

exports.updateTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
        });

        res.json(task);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateTaskStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const task = await Task.findById(
            req.params.id
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found",
            });
        }

        // Only assigned user can update
        if (
            !task.assignedTo ||
            task.assignedTo.toString() !== req.user.id
        ) {
            return res.status(403).json({
                message: "Access denied",
            });
        }

        task.status = status;

        await task.save();

        res.json({
            message: "Status updated",
            task,
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

exports.addComment = async (req, res) => {
    try {
        const { text } = req.body;

        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found",
            });
        }

        task.comments.push({
            user: req.user.id,
            text,
        });

        await task.save();

        res.json(task);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};
exports.deleteTask = async (req, res) => {
    try {
        await Task.findByIdAndDelete(req.params.id);

        res.json({ message: "Task deleted" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};