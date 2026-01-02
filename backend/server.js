const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let students = [];

// Get all students
app.get("/api/students", (req, res) => {
  res.json(students);
});

// Add student
app.post("/api/students", (req, res) => {
  const student = { id: Date.now(), ...req.body };
  students.push(student);
  res.status(201).json(student);
});

// Update student
app.put("/api/students/:id", (req, res) => {
  const id = Number(req.params.id);
  students = students.map(s =>
    s.id === id ? { ...s, ...req.body } : s
  );
  res.json({ message: "Student updated" });
});

// Delete student
app.delete("/api/students/:id", (req, res) => {
  const id = Number(req.params.id);
  students = students.filter(s => s.id !== id);
  res.json({ message: "Student deleted" });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
