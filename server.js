require('dotenv').config();
const express = require('express');
const app = express();
const connectDB = require("./config/db");
const cors = require('cors');
app.use(cors());
// Middleware (JSON data read karne ke liye)
app.use(express.json());


const cacheRoutes = require('./routes/cacheRoutes');
app.use('/cache', cacheRoutes);
// Test route (check karne ke liye server chal raha ya nahi)
app.get('/', (req, res) => {
    res.send("CacheX server running 🚀");
});
connectDB();
// Server start
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log("Routes loaded");
    console.log("THIS SERVER FILE IS RUNNING");
});
