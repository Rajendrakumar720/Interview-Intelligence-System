const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/interviewAI")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Schema
const ScoreSchema = new mongoose.Schema({
username: String,
score: Number,
accuracy: Number,
date: { type: Date, default: Date.now }
});

// Model
const Score = mongoose.model("Score", ScoreSchema);

// API route
app.post("/save-score", async (req, res) => {

const { username, score, accuracy } = req.body;

const newScore = new Score({
username,
score,
accuracy
});

await newScore.save();

res.json({ message: "Score saved successfully" });

});

// server start
app.listen(5000, () => {
console.log("Server running on port 5000");
});

