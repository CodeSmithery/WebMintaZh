const User = require('../models/User');

exports.index = async (req, res) => {
    const users = await User.find();
    res.render('index', { users });
};

exports.newForm = (req, res) => {
    res.render('new');
};

exports.create = async (req, res) => {
    await User.create(req.body);
    res.redirect('/');
};

exports.editForm = async (req, res) => {
    const user = await User.findById(req.params.id);
    res.render('edit', { user });
};

exports.update = async (req, res) => {
    await User.findByIdAndUpdate(req.params.id, req.body);
    res.redirect('/');
};

exports.delete = async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.redirect('/');
};