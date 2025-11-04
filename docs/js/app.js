import express from "express";
import mongoose from "mongoose";

const app = express();
app.use(express.json());

// Replace this with your actual MongoDB URI
const uri =
  "mongodb+srv://dmgeorgescu_db_user:T84extGlHLrFd27H@donez.t6osckx.mongodb.net/?appName=donez";

mongoose
  .connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch((err) => console.error("❌ Error connecting to MongoDB:", err));

// Example schema
const donationSchema = new mongoose.Schema({
  username: String,
  items: [String],
  location: String,
});

const Donation = mongoose.model("Donation", donationSchema);

// Example route
app.post("/api/add-donation", async (req, res) => {
  const donation = new Donation(req.body);
  await donation.save();
  res.json({ message: "Donation saved!" });
});

app.listen(3000, () =>
  console.log("🚀 Server running on http://localhost:3000")
);
