const express = require("express");
const app = express();
require("dotenv").config();
const cors = require("cors"); // ⭐ เพิ่ม

// ⭐ middleware
app.use(cors()); // ⭐ เปิด CORS (สำคัญมาก)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ⭐ import routes
const itemRoutes = require("./routes/items.routes");
const authRoutes = require("./routes/auth.routes");
const adminRoutes = require("./routes/admin.routes");

// ⭐ routes
app.use("/api/auth", authRoutes);
app.use("/api/items", itemRoutes);
app.use("/api/admin", adminRoutes);

// ⭐ test route
app.get("/", (req, res) => {
  res.send("API is running");
});

// ⭐ start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
