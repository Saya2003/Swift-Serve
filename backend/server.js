// backend/server.js

require('dotenv').config(); 

const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3001;

// Import routers
const ticketsRouter = require('./routes/tickets.router');
const chatRouter = require('./routes/chat.router');
const predictionsRouter = require('./routes/predictions.router'); // ✅ ADD THIS

// Import scheduler
const scheduler = require('./services/scheduler'); // ✅ ADD THIS

const supabase = require('./supabaseClient'); 

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Swift Serve Backend Running.');
});

// Register routers
app.use('/api/tickets', ticketsRouter);
app.use('/api/chat', chatRouter);
app.use('/api/predictions', predictionsRouter); // ✅ ADD THIS

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Test chat endpoint: http://localhost:${PORT}/api/chat/test`);
    
    // Start prediction scheduler
    scheduler.start(); // ✅ ADD THIS
});