const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const app = express();

// Middlewares
app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

app.use(
    cors({
        origin: "http://localhost:3000",
        credentials: true,
    })
);

// Health Check Route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "PrepAI Backend Running 🚀",
    });
});

module.exports = app;