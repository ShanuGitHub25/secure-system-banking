const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const dotenv = require("dotenv");
const rateLimit = require("express-rate-limit");
const swaggerUi = require("swagger-ui-express");
const morgan = require("morgan");
const compression = require("compression");
const cookieParser = require("cookie-parser");
const mongoSanitize = require("express-mongo-sanitize");
const xss = require("xss-clean");
const hpp = require("hpp");

dotenv.config();

const connectDB = require("./config/db");
const swaggerSpec = require("./config/swagger");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const transactionRoutes = require("./routes/transactionRoutes");

// -----------------------------------------------------------------------------
// Connect Database
// -----------------------------------------------------------------------------
connectDB();

const app = express();

// Hide Express framework information
app.disable("x-powered-by");

// Trust reverse proxy (Render, Railway, Nginx, etc.)
app.set("trust proxy", 1);

// -----------------------------------------------------------------------------
// Security Middleware
// -----------------------------------------------------------------------------
app.use(helmet());

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);

// Compress responses
app.use(compression());

// Parse Cookies
app.use(cookieParser());

// Request Logging
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
} else {
  app.use(morgan("combined"));
}

// Prevent NoSQL Injection
app.use(mongoSanitize());

// Prevent XSS attacks
app.use(xss());

// Prevent HTTP Parameter Pollution
app.use(hpp());

// -----------------------------------------------------------------------------
// Body Parsing
// -----------------------------------------------------------------------------
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true, limit: "10kb" }));

// -----------------------------------------------------------------------------
// Rate Limiting
// -----------------------------------------------------------------------------

// General API limiter
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
});

app.use("/api", apiLimiter);

// Authentication limiter
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many authentication attempts. Please try again later.",
  },
});

app.use("/api/auth/login", authLimiter);
app.use("/api/auth/register", authLimiter);

// -----------------------------------------------------------------------------
// Swagger Documentation
// -----------------------------------------------------------------------------
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// -----------------------------------------------------------------------------
// Health Check
// -----------------------------------------------------------------------------
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    application: "Secure Banking Management System",
    status: "Running",
    environment: process.env.NODE_ENV || "development",
    timestamp: new Date().toISOString(),
  });
});

// -----------------------------------------------------------------------------
// Routes
// -----------------------------------------------------------------------------
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/transactions", transactionRoutes);

// -----------------------------------------------------------------------------
// Error Handling
// -----------------------------------------------------------------------------
app.use(notFound);
app.use(errorHandler);

// -----------------------------------------------------------------------------
// Server
// -----------------------------------------------------------------------------
const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`
========================================================
🏦 Secure Banking Management System API Started

🚀 Environment : ${process.env.NODE_ENV || "development"}
🌐 Server      : http://localhost:${PORT}
📄 Swagger Docs: http://localhost:${PORT}/api-docs
❤️ Health Check: http://localhost:${PORT}/api/health

========================================================
`);
});

module.exports = app;