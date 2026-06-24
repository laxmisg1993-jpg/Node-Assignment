const express = require("express");
const dayjs = require("dayjs");
const getTasks = require("./taskManager");

const app = express();
const PORT = 3000;

// ✅ Root route → show current date
app.get("/", (req, res) => {
    const currentDate = dayjs().format("YYYY-MM-DD HH:mm:ss");

    res.send(`
        <h1>Welcome to Task Manager</h1>
        <p>Current Date & Time: ${currentDate}</p>
    `);
});

// ✅ Tasks route → fetch tasks using async/await
app.get("/tasks", async (req, res) => {
    try {
        const tasks = await getTasks();
        res.json(tasks);
    } catch (error) {
        res.status(500).send("Error retrieving tasks");
    }
});

// ✅ Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
