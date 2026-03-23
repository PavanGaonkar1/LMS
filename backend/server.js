const express = require("express");
const cors = require("cors");
require("dotenv").config();
const authRoutes = require("./routes/authRoutes");
const testRoutes = require("./routes/testRoutes");
const courseRoutes = require("./routes/courseRoutes");
const lectureRoutes = require("./routes/lectureRoutes");
const progressRoutes = require("./routes/progressRoutes");

const connectDB = require("./config/db");

const app = express();

app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://lms-seven-self.vercel.app"
  ],
  credentials: true
}));
app.use(express.json());

// connect database
connectDB();
//middleware
app.use("/api/auth", authRoutes);
app.use("/api", testRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/lectures", lectureRoutes);
app.use("/api/progress", progressRoutes);

app.get("/", (req, res) => {
  res.send("LMS API is running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("Server running"));