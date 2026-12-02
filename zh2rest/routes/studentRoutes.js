const express = require('express');
const router = express.Router();

const controller =
require('../controllers/studentController');

router.get('/stud', controller.getAll);
router.get('/stud/:id', controller.getOne);

router.post('/stud', controller.create);

router.put('/stud/:id', controller.update);

router.delete('/stud/:id', controller.delete);

module.exports = router;