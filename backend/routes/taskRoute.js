import express from "express";
import Task from "../model/task.model.js";
import auth from "../middleware/auth.middleware.js";

const router = express.Router();

// Create task
router.post("/", auth, async (req, res) => {
    try {
        const { title } = req.body;

        if (!title) return res.status(400).json({ message: "Title required" });

        const task = new Task({ title, user: req.user.id });

        await task.save();

        res.status(201).json(task);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

// Get user's tasks
router.get("/", auth, async (req, res) => {
    try {
        const tasks = await Task.find({ user: req.user.id }).sort({ createdAt: -1 });
        res.json(tasks);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

// Update (toggle or set status)
router.put("/:id", auth, async (req, res) => {
    try {
        const { status, title } = req.body;

        const task = await Task.findOne({ _id: req.params.id, user: req.user.id });

        if (!task) return res.status(404).json({ message: "Not found" });

        if (status) task.status = status;
        if (title) task.title = title;

        await task.save();

        res.json(task);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

// Delete
router.delete("/:id", auth, async (req, res) => {
    try {
        const task = await Task.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id,
        });

        if (!task) return res.status(404).json({ message: "Not found" });
        
        res.json({ message: "Deleted" });
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

export default router;
