const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let users = [
  { id: 1, name: "Ahmed", email: "Ahmed@gmail.com" },
  { id: 2, name: "Rohan", email: "Rohan@gmail.com" },
];

app.get("/", (req, res) => {
  res.send("API is running");
});

app.get("/api/users", (req, res) => {
  res.json(users);
});

app.post("/api/users", (req, res) => {
  const { name, email } = req.body;

  const newUser = {
    id: Date.now(),
    name,
    email,
  };

  users.push(newUser);
  res.status(201).json(newUser);
});

app.put("/api/users/:id", (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;

  users = users.map((user) =>
    user.id == id ? { ...user, name, email } : user
  );

  res.json({ message: "User updated" });
});

app.delete("/api/users/:id", (req, res) => {
  const { id } = req.params;
  users = users.filter((user) => user.id != id);
  res.json({ message: "User deleted" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
