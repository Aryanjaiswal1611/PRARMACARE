require("dotenv").config();
const mongoose = require("mongoose");
const app = require("./app");
const port = Number(process.env.PORT || 5000);
async function start() {
  if (!process.env.MONGODB_URI) { console.error("MONGODB_URI is required. Copy .env.example to .env."); process.exit(1); }
  try {
    await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 8000 });
    app.listen(port, () => console.log("PharmaCare API listening on port " + port));
  } catch (error) { console.error("Database connection failed:", error.message); process.exit(1); }
}
start();
