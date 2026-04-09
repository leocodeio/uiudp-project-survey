const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/soloTravelDB";

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files (HTML, CSS, JS)
app.use(express.static(__dirname));

// MongoDB Connection
mongoose
  .connect(MONGODB_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log(err));

// Schema
const SurveySchema = new mongoose.Schema({
  age: { type: String },
  occupation: { type: String },
  frequency: { type: String },
  trip_type: { type: String },
  comfort: { type: String },
  tools: { type: String },
  features: { type: String },
  helpful: { type: String },
  challenge: { type: String },
  overwhelmed: { type: String },
  internet_safety: { type: String },
  safety_info: { type: String },
  mismatch: { type: String },
  local_interaction: { type: String },
  interaction_issue: { type: String },
  emergency: { type: String },
  improvement: { type: String },
  verified: { type: Boolean, default: false }
});
const Survey = mongoose.model("Survey", SurveySchema);

// API routes
app.post("/api/survey", async (req, res) => {
  try {
    if (Array.isArray(req.body)) {
      await Survey.insertMany(req.body);
    } else {
      await Survey.create(req.body);
    }
    res.json({ message: "Saved successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.patch("/api/survey/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { verified } = req.body;
    await Survey.findByIdAndUpdate(id, { verified });
    res.json({ message: "Updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/survey", async (req, res) => {
  try {
    const data = await Survey.find().sort({ _id: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Serve main pages
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/admin", (req, res) => {
  res.sendFile(path.join(__dirname, "admin.html"));
});

// Start server
if (process.env.NODE_ENV !== "production") {
  app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
