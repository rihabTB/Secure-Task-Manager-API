const express = require('express');
const { protect } = require('../middlewares/protect');
const { createTask, getTasks, deleteTask } = require('../controllers/taskController');

const router = express.Router();

router.use(protect);

router.post('/', createTask);
router.get('/', getTasks);
router.delete('/:id', deleteTask);

module.exports = router;