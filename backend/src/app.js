const express = require('express');
const cors = require('cors');
const authRoutes =  require('./routes/auth.routes');
const jobApplicationRoutes = require('./routes/job-application.routes');
const dashboardRoutes = require('./routes/dashboard.routes');
const errorHandler = require('./middlewares/error.middleware');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// Health check API
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success:true,
        message: "Job Tracker API is running successfully"
    })
})

app.use('/api/auth', authRoutes);
app.use('/api/job-applications', jobApplicationRoutes);
app.use('/api/dashboard', dashboardRoutes);


app.use(errorHandler);
module.exports = app;