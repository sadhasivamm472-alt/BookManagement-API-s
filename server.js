const express = require('express');
require('dotenv').config();

const { testConnection } = require('./config/db');

const app = express();
app.use(express.json());
const bookRoutes = require('./routes/bookRoutes.js');
app.use('/books', bookRoutes);

// Test API
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Book Management API is running!'
    });
});

// Start Server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await testConnection();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error('Unable to start application.');
        process.exit(1);
    }
};

startServer();