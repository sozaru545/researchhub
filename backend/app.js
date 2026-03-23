require('dotenv').config();
const express = require('express');
const cors = require('cors');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const connectDB = require('./config/database');

const authRoutes = require('./routes/authRoutes');
const projectRoutes = require('./routes/projectRoutes');
const artifactRoutes = require('./routes/artifactRoutes');

const app = express();
connectDB();

app.use(express.json());

app.use(cors({
  origin: 'http://localhost:4200',
  credentials: true
}));

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: process.env.MONGO_URI }),
  cookie: {
    httpOnly: true,
    maxAge: 1000 * 60 * 60,
    path: '/'
  }
}));

app.use('/api', authRoutes);
app.use('/api', projectRoutes);
app.use('/api', artifactRoutes);

app.get('/', (req, res) => {
  res.send('ResearchHub API is running');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));