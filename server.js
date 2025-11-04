import express from "express";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Parse JSON
app.use(express.json());

// Serve static files din folderul public
app.use(express.static(path.join(__dirname, "public")));

// MongoDB (rămâne neschimbat)
const uri =
  "mongodb+srv://dmgeorgescu_db_user:T84extGlHLrFd27H@donez.t6osckx.mongodb.net/"; // pune URI-ul tău
mongoose
  .connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch((err) => console.error("❌ Error connecting to MongoDB:", err));

// Rutele API (rămân neschimbate)

// Default route pentru index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Serve doneaza.html direct
app.get("/doneaza", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "doneaza.html"));
});

const PORT = 3000;
app.listen(PORT, () =>
  console.log(`🚀 Server running at http://localhost:${PORT}`)
);
