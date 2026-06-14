const express = require('express');
const connectDB = require('./config/database');
const app = express();
app.use(express.json());






connectDB().then(() => {
    console.log('Connected to MongoDB');
    app.listen(3000, () => {
        console.log('Server is running on port 3000');
    });
}).catch((error) => {
    console.error('Error connecting to MongoDB:', error);
});

