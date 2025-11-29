// server.js

// ============================
// 1) Load Dependencies
// ============================
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config(); // load .env file

// Load the User model
const User = require("./models/User");

// Initialize the express application
const app = express();

// Middleware: allow express to read JSON data
app.use(express.json());

// ============================
// 2) Connect to MongoDB (local or Atlas)
// ============================
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("🌿 MongoDB Connected"))
  .catch((err) => console.log("❌ Database connection error:", err));

// ============================
// 3) ROUTES
// ============================

/*
  GET /users
  Return ALL users from the database
*/
app.get("/users", async (req, res) => {
  try {
    const users = await User.find(); // mongoose method to get all documents
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/*
  POST /users
  Add a new user to the database
  Body example:
  {
    "name": "John",
    "email": "john@example.com",
    "age": 25
  }
*/
app.post("/users", async (req, res) => {
  try {
    const newUser = await User.create(req.body); // create new document
    res.json(newUser);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

/*
  PUT /users/:id
  Edit a user by ID
*/
app.put("/users/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id, // ID from URL
      req.body, // updated data sent in request body
      { new: true } // return updated document
    );
    res.json(updatedUser);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

/*
  DELETE /users/:id
  Remove a user by ID 
*/
app.delete("/users/:id", async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(
      req.params.id // ID from URL
    );
    res.json({ message: "User deleted", deletedUser });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ============================
// 4) Start the Server
// ============================
app.listen(process.env.PORT, () =>
  console.log(`🚀 Server running on http://localhost:${process.env.PORT}`)
);
