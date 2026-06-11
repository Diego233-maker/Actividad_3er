const express = require('express');
const cors = require('cors');
require ('dotenv').config();
const db = require('./config/db');
const app = express();
app.use(cors());
app.use(express.json());
const authRoutes = require('./routes/auth.routes');
const taskRoutes = require('./routes/task.routes');
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
const PORT =  process.env.PORT ;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
