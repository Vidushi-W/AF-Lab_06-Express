const express = require('express');
const routes = require('./routes/route');

const app = express();
const PORT = 5000;

// Middleware to parse JSON
app.use(express.json());
app.use('/api', routes);

let posts = [];
let idCounter = 1;

// Test route
app.get('/', (req, res) => {
    res.send('Social Media API is running...');
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});