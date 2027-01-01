require("dotenv").config();

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const holdingRoute = require("./routes/holdingRoute");
const watchlistRoute = require("./routes/watchlistRoute");
const authRoute = require("./routes/authRoute");
const orderRoute = require("./routes/orderRoute");

const PORT = process.env.PORT || 8080;
const url = process.env.MONGO_URL;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

// Routes
app.use("/auth", authRoute);
app.use("/", holdingRoute);
app.use("/", watchlistRoute);
app.use("/", orderRoute);

// Database connection
async function main() {
  await mongoose.connect(url);
  console.log("Connected to Database");

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Listening to port ${PORT}`);
  });
}

main().catch((err) => {
  console.error("Database connection failed:", err);
});
