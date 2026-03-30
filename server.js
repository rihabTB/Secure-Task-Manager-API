require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const passport = require('passport');
const cookieParser = require('cookie-parser');

require('./config/passport');

const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');
const errorHandler = require('./middlewares/errorHandler');

const helmet = require('helmet');
const xss = require('xss-clean');
const mongoSanitize = require('express-mongo-sanitize');
const rateLimit = require('express-rate-limit');

const app = express();

//security
app.use(helmet());
app.use(xss());
app.use(mongoSanitize());
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));

app.use(express.json());
app.use(cookieParser());
app.use(passport.initialize());

//routes
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

//error handler
app.use(errorHandler);

//DB + server
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('DB connected'));

app.listen(5000, () => console.log('Server running'));