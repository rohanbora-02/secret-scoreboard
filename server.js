const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, "data.json");

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// ── Helpers ──────────────────────────────────────────────────────
function readData() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
    }
  } catch {}
  return { submissions: [] };
}

function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// ── Routes ───────────────────────────────────────────────────────

// POST /api/submit — save a new submission
app.post("/api/submit", (req, res) => {
  const { scores } = req.body;
  const required = ["relationships", "career", "image", "entertainment", "spiritual", "worries"];

  if (!scores || typeof scores !== "object") {
    return res.status(400).json({ error: "Missing scores" });
  }

  const total = required.reduce((sum, k) => sum + (parseInt(scores[k]) || 0), 0);
  if (total !== 100) {
    return res.status(400).json({ error: `Points must total 100. Got ${total}.` });
  }

  const entry = {
    id: Date.now(),
    timestamp: new Date().toISOString(),
    scores: Object.fromEntries(required.map(k => [k, parseInt(scores[k]) || 0]))
  };

  const data = readData();
  data.submissions.push(entry);
  writeData(data);

  res.json({ ok: true, count: data.submissions.length });
});

// GET /api/results — return averages + count
app.get("/api/results", (req, res) => {
  const data = readData();
  const subs = data.submissions;
  const categories = ["relationships", "career", "image", "entertainment", "spiritual", "worries"];

  if (!subs.length) {
    return res.json({ count: 0, averages: {}, distributions: {} });
  }

  const averages = Object.fromEntries(
    categories.map(k => [
      k,
      Math.round(subs.reduce((sum, s) => sum + (s.scores[k] || 0), 0) / subs.length)
    ])
  );

  // Distribution: bucket 0-9, 10-19... 90-100
  const distributions = Object.fromEntries(
    categories.map(k => {
      const buckets = Array(11).fill(0);
      subs.forEach(s => {
        const val = s.scores[k] || 0;
        const bucket = Math.min(Math.floor(val / 10), 10);
        buckets[bucket]++;
      });
      return [k, buckets];
    })
  );

  res.json({ count: subs.length, averages, distributions });
});

// DELETE /api/reset — clear all data (admin use)
app.delete("/api/reset", (req, res) => {
  const secret = req.headers["x-admin-secret"];
  if (secret !== process.env.ADMIN_SECRET && process.env.ADMIN_SECRET) {
    return res.status(403).json({ error: "Forbidden" });
  }
  writeData({ submissions: [] });
  res.json({ ok: true });
});

// Fallback → serve frontend
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Secret Scoreboard running on port ${PORT}`);
});
