// server.js (CommonJS version)

const express = require("express");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const passportConfig = require("./lib/passportConfig");
const cors = require("cors");
const fs = require("fs");

// Load environment variables
dotenv.config();

// MongoDB Atlas connection
mongoose
  .connect(process.env.MONGO_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Initialize directories if they don't exist
if (!fs.existsSync("./public")) fs.mkdirSync("./public");
if (!fs.existsSync("./public/resume")) fs.mkdirSync("./public/resume");
if (!fs.existsSync("./public/profile")) fs.mkdirSync("./public/profile");

const app = express();
const port = process.env.PORT || 4444;

// Middleware setup
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors());
app.use(express.json());
app.use(passportConfig.initialize());

// Routes
app.use("/auth", require("./routes/authRoutes"));
app.use("/api", require("./routes/apiRoutes"));
app.use("/upload", require("./routes/uploadRoutes"));
app.use("/host", require("./routes/downloadRoutes"));

// Start the server
app.listen(port, () => {
  console.log(`🚀 Server started on port ${port}!`);
});
