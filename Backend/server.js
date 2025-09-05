const express = require("express");
const fs = require("fs");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const dbfile = "./db.json";

//here we are reading the database


function readData() {
  return JSON.parse(fs.readFileSync(dbfile, "utf-8"));
}
function writeData(data) {
  fs.writeFileSync(dbfile, JSON.stringify(data, null, 2));
}

// GET all
app.get("/todos", (req, res) => {
  const db = readData();
  res.json(db.todos);
});

// POST add
app.post("/todos", (req, res) => {
  const db = readData();
  const newTodo = { id: Date.now(), text: req.body.text, completed: false };
  db.todos.push(newTodo);
  writeData(db);
  res.json(newTodo);
});

// DELETE
app.delete("/todos/:id", (req, res) => {
  const db = readData();
  db.todos = db.todos.filter(t => t.id !== parseInt(req.params.id));
  writeData(db);
  res.json({ success: true });
});

app.listen(5000, () => {
  console.log(" Server running at http://localhost:5000");
});