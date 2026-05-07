const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Atlas connection string
const uri = "mongodb+srv://<username>:<password>@cluster0.mongodb.net/esp32DB";
mongoose.connect(uri)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB error:", err));

// Example schema
const CommandSchema = new mongoose.Schema({
  command: String,
  timestamp: { type: Date, default: Date.now }
});
const Command = mongoose.model("Command", CommandSchema);

// API route to save command
app.post("/api/control", async (req, res) => {
  const { command } = req.body;
  const newCommand = new Command({ command });
  await newCommand.save();
  res.json({ status: "ok", command });
});

// API route to get commands
app.get("/api/control", async (req, res) => {
  const commands = await Command.find().sort({ timestamp: -1 });
  res.json(commands);
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
