const express = require('express');
const mongoose = require('mongoose');

const app = express();

app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');

mongoose.connect('mongodb://127.0.0.1:27017/web2');

const userRoutes = require('./routes/userRoutes');

app.use('/', userRoutes);

app.listen(3000, () => {
    console.log('CRUD szerver fut');
});