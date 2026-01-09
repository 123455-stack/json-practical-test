require("dotenv").config();
const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const SECRET = process.env.JWT_SECRET || "change_me";

// simple in-memory data
const users = [];        // { id, email, pass }
const habits = [];       // { id, userId, name }
const doneList = [];     // { userId, habitId, date }

const id = () => crypto.randomUUID();
const today = () => new Date().toISOString().slice(0, 10);

// auth middleware
function auth(req, res, next) {
  const h = req.headers.authorization;
  if (!h || !h.startsWith("Bearer ")) return res.status(401).json({ error: "No token" });

  try {
    const token = h.split(" ")[1];
    const data = jwt.verify(token, SECRET);
    req.userId = data.userId;
    next();
  } catch {
    return res.status(401).json({ error: "Bad token" });
  }
}

// ---------- AUTH ----------
app.post("/auth/signup", async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: "email/password required" });

  if (users.find(u => u.email === email)) {
    return res.status(409).json({ error: "User already exists" });
  }

  const pass = await bcrypt.hash(password, 10);
  users.push({ id: id(), email, pass });

  res.status(201).json({ message: "Signup ok" });
});

app.post("/auth/login", async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: "email/password required" });

  const user = users.find(u => u.email === email);
  if (!user) return res.status(401).json({ error: "Invalid login" });

  const ok = await bcrypt.compare(password, user.pass);
  if (!ok) return res.status(401).json({ error: "Invalid login" });

  const token = jwt.sign({ userId: user.id }, SECRET, { expiresIn: "7d" });
  res.json({ token });
});

// ---------- HABITS ----------
app.get("/habits", auth, (req, res) => {
  res.json({ habits: habits.filter(h => h.userId === req.userId) });
});

app.post("/habits", auth, (req, res) => {
  const { name } = req.body || {};
  if (!name) return res.status(400).json({ error: "name required" });

  const habit = { id: id(), userId: req.userId, name: String(name).trim() };
  habits.push(habit);

  res.status(201).json({ habit });
});

app.post("/habits/:id/complete", auth, (req, res) => {
  const habitId = req.params.id;
  const habit = habits.find(h => h.id === habitId && h.userId === req.userId);
  if (!habit) return res.status(404).json({ error: "Habit not found" });

  const date = today();
  const already = doneList.find(d => d.userId === req.userId && d.habitId === habitId && d.date === date);

  if (!already) doneList.push({ userId: req.userId, habitId, date });

  res.json({ message: "Done", habitId, date });
});

app.get("/habits/:id/status", auth, (req, res) => {
  const habitId = req.params.id;
  const date = req.query.date;

  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return res.status(400).json({ error: "date must be YYYY-MM-DD" });
  }

  const habit = habits.find(h => h.id === habitId && h.userId === req.userId);
  if (!habit) return res.status(404).json({ error: "Habit not found" });

  const completed = doneList.some(d => d.userId === req.userId && d.habitId === habitId && d.date === date);
  res.json({ habitId, date, completed });
});

app.listen(PORT, () => console.log("Running on http://localhost:" + PORT));
