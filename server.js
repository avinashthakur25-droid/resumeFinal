// server.js

const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = 3000;

// -------------------- Middleware --------------------
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname)); // ✅ Serve static frontend files (HTML, CSS, JS)

// -------------------- MySQL Connection --------------------
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "#Avi@0901", // your MySQL password
  database: "resume_maker",
});

db.connect((err) => {
  if (err) {
    console.error("❌ Database connection failed:", err);
  } else {
    console.log("✅ Database connected successfully");
  }
});

// -------------------- SIGNUP Route --------------------
app.post("/signup", (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const checkUserQuery = "SELECT * FROM users WHERE email = ?";
  db.query(checkUserQuery, [email], (err, result) => {
    if (err) {
      console.error("❌ Error checking user:", err);
      return res.status(500).json({ message: "Database error" });
    }

    if (result.length > 0) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const insertQuery =
      "INSERT INTO users (username, email, password) VALUES (?, ?, ?)";
    db.query(insertQuery, [username, email, password], (err) => {
      if (err) {
        console.error("❌ Error inserting user:", err);
        return res.status(500).json({ message: "Signup failed" });
      }
      console.log(`✅ New user added: ${email}`);
      res.status(200).json({ message: "Signup successful!" });
    });
  });
});

// -------------------- LOGIN Route --------------------
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password required" });
  }

  const query = "SELECT * FROM users WHERE email = ? AND password = ?";
  db.query(query, [email, password], (err, result) => {
    if (err) {
      console.error("❌ Error during login:", err);
      return res.status(500).json({ message: "Database error" });
    }

    if (result.length === 0) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    console.log(`✅ Login successful for: ${email}`);
    res.status(200).json({ message: "Login successful!" });
  });
});

// -------------------- SERVER --------------------
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
