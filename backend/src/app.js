const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const compression = require("compression");
const rateLimit = require("express-rate-limit");

const healthRoutes = require("./features/health/health.routes");
const notesRoutes = require("./features/notes/notes.routes");

const errorHandler = require("./middleware/errorHandler");
const logger = require("./utils/logger");

require("./config/db");

const app = express();

/*
--------------------------------
Security Settings
--------------------------------
*/
app.disable("x-powered-by");

app.use(
  helmet({
    crossOriginResourcePolicy: false
  })
);

/*
--------------------------------
CORS Configuration
--------------------------------
*/
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: false
  })
);

/*
--------------------------------
Compression
--------------------------------
*/
app.use(compression());

/*
--------------------------------
Body Parser
Limit to prevent abuse
--------------------------------
*/
app.use(express.json({ limit: "1mb" }));

/*
--------------------------------
Request Logger
--------------------------------
*/
app.use((req, res, next) => {

  logger.info({
    method: req.method,
    url: req.originalUrl,
    ip: req.ip,
    timestamp: new Date().toISOString()
  });

  next();

});

/*
--------------------------------
Rate Limiter
--------------------------------
*/
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false
});

app.use(limiter);

/*
--------------------------------
Health Route
(should be fast)
--------------------------------
*/
app.use("/api/health", healthRoutes);

/*
--------------------------------
API Routes
--------------------------------
*/
app.use("/api/notes", notesRoutes);

/*
--------------------------------
404 Route Handler
--------------------------------
*/
app.use((req, res) => {
  res.status(404).json({
    status: "error",
    message: "Route not found"
  });
});

/*
--------------------------------
Global Error Handler
--------------------------------
*/
app.use(errorHandler);

module.exports = app;