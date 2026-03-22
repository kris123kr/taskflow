
require('dotenv').config();
var createError   = require('http-errors');
var express       = require('express');
var path          = require('path');
var cookieParser  = require('cookie-parser');
var logger        = require('morgan');
var cors          = require('cors');
var helmet        = require('helmet');
var mongoSanitize = require('express-mongo-sanitize');

var connectDB     = require('./config/db');

// ─── Route Imports (express-generator style) ─────────────────
var indexRouter    = require('./routes/index');
var authRouter     = require('./routes/auth');
var usersRouter    = require('./routes/users');
var projectsRouter = require('./routes/projects');
var tasksRouter    = require('./routes/tasks');

var errorHandler   = require('./middleware/errorHandler');

// ─── Connect Database ─────────
connectDB();

var app = express();

// ─── Security Middleware ──────
app.use(helmet());
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
}));
app.use(mongoSanitize());  // Prevent NoSQL injection

// ─── Express Generator Defaults ──────────────────────────────
app.use(logger(process.env.NODE_ENV === 'development' ? 'dev' : 'combined'));
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// ─── Mount Routers ────────────────────────────────────────────
app.use('/',              indexRouter);
app.use('/api/auth',      authRouter);
app.use('/api/users',     usersRouter);
app.use('/api/projects',  projectsRouter);
app.use('/api/tasks',     tasksRouter);

// ─── 404 Handler (express-generator default) ─────────────────
app.use(function(req, res, next) {
  next(createError(404, 'Route not found: ' + req.originalUrl));
});

// ─── Centralized Error Handler ────────────────────────────────
app.use(errorHandler);

module.exports = app;
