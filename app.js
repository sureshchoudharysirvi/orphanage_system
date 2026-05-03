const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
// const nodemon=require('nodemon')
const app = express();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));
// app.use(nodemon.config());

// Routes
const childRoutes = require('./routes/childRoutes');
app.use('/', childRoutes);

// Start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});