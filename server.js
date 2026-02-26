const express = require("express");
const cors = require("cors");

const app = express();
const tasksRoutes = require("./routes/tasks");

// Serve static frontend files from "public" folder
app.use(express.static("public"));

app.use(cors());
app.use(express.json());

// Backend API routes
app.use("/tasks", tasksRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});