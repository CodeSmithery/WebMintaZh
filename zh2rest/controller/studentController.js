const Student = require('../models/Student');

exports.getAll = async (req, res) => {

    try {
        const students = await Student.find();
        res.json(students);
    }
    catch(err){
        res.status(500).json({
            message: err.message
        });
    }
};

exports.getOne = async (req, res) => {

    try {
        const student = await Student.findById(req.params.id);

        res.json(student);
    }
    catch(err){
        res.status(500).json({
            message: err.message
        });
    }
};

exports.create = async (req, res) => {

    try {

        const student = await Student.create(req.body);

        res.json({
            message: student
        });

    } catch(err){

        res.status(500).json({
            message: err.message
        });

    }
};

exports.update = async (req, res) => {

    try {

        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new:true }
        );

        res.json({
            message: student
        });

    } catch(err){

        res.status(500).json({
            message: err.message
        });

    }
};

exports.delete = async (req, res) => {

    try {

        const student =
            await Student.findByIdAndDelete(req.params.id);

        res.json({
            message: "Student successfully deleted",
            student
        });

    } catch(err){

        res.status(500).json({
            message: err.message
        });

    }
};