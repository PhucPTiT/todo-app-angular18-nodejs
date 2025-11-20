const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");

const tasksFile = path.join(__dirname, "../data/tasks.json");

// Helper to read tasks
function readTasks() {
    if (!fs.existsSync(tasksFile)) {
        return [];
    }
    const data = fs.readFileSync(tasksFile, "utf8");
    return JSON.parse(data);
}

// Helper to write tasks
function writeTasks(tasks) {
    fs.writeFileSync(tasksFile, JSON.stringify(tasks, null, 2));
}

// GET /api/tasks
router.get("/", (req, res) => {
    const { skip = 0, limit } = req.query;
    const tasks = readTasks();
    const total = tasks.length;
    const start = Number(skip);
    const lim = limit ? Number(limit) : total - start;
    const todos = tasks.slice(start, start + lim);
    res.json({ todos, total, skip: start, limit: lim });
});

// GET /api/tasks/:id
router.get("/:id", (req, res) => {
    const tasks = readTasks();
    const task = tasks.find((t) => t.id === Number(req.params.id));
    if (!task) {
        return res.status(404).json({ message: "Task not found" });
    }
    res.json(task);
});

// POST /api/tasks
router.post("/", (req, res) => {
    const tasks = readTasks();
    const maxId = tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) : 0;
    const newTask = { id: maxId + 1, ...req.body };
    tasks.push(newTask);
    writeTasks(tasks);
    res.status(201).json(newTask);
});

// PUT /api/tasks/:id
router.put("/:id", (req, res) => {
    const tasks = readTasks();
    const index = tasks.findIndex((t) => t.id === Number(req.params.id));
    if (index === -1) {
        return res.status(404).json({ message: "Task not found" });
    }
    tasks[index] = { ...tasks[index], ...req.body };
    writeTasks(tasks);
    res.json(tasks[index]);
});

// DELETE /api/tasks/:id
router.delete("/:id", (req, res) => {
    const tasks = readTasks();
    const index = tasks.findIndex((t) => t.id === Number(req.params.id));
    if (index === -1) {
        return res.status(404).json({ message: "Task not found" });
    }
    const deletedTask = tasks.splice(index, 1);
    writeTasks(tasks);
    res.json(deletedTask[0]);
});

module.exports = router;
