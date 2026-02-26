const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "..", "tasks.json");

const readTasks = () => {
  const data = fs.readFileSync(filePath);
  return JSON.parse(data);
};

const writeTasks = (tasks) => {
  fs.writeFileSync(filePath, JSON.stringify(tasks, null, 2));
};

const getTasks = (req, res) => {
  const tasks = readTasks();
  res.json(tasks);
};

const addTask = (req, res) => {
  const tasks = readTasks();
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Task title is required" });
  }

  const newTask = {
    id: Date.now(),
    title,
    completed: false,
  };

  tasks.push(newTask);
  writeTasks(tasks);

  res.status(201).json(newTask);
};

const deleteTask = (req, res) => {
  const tasks = readTasks();
  const taskId = parseInt(req.params.id);

  const filteredTasks = tasks.filter((task) => task.id !== taskId);

  writeTasks(filteredTasks);

  res.json({ message: "Task deleted" });
};

const toggleTask = (req, res) => {
  const tasks = readTasks();
  const taskId = parseInt(req.params.id);

  const updatedTasks = tasks.map((task) => {
    if (task.id === taskId) {
      return { ...task, completed: !task.completed };
    }
    return task;
  });

  writeTasks(updatedTasks);

  res.json({ message: "Task updated" });
};

module.exports = {
  getTasks,
  addTask,
  deleteTask,
  toggleTask,
};