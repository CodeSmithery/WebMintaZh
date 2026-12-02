const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    firstname: String,
    lastname: String,
    login: String,
    password: String
});

module.exports = mongoose.model('User', UserSchema);