const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/auth.routes");
const errorHandler = require("./middlewares/error.middleware");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/v1", (req, res) => {
  res.json({ message: "Secure Task Manager API" });
});

app.use("/api/v1/auth", authRoutes);

app.use(errorHandler);

module.exports = app;
