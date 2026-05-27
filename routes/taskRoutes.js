const express = require('express');
const { createTask, getTasks, getTask, updateTask, deleteTask, searchTasks } = require('../controllers/taskController');
const { authenticateToken } = require('../middleware/auth');
const { validateTask } = require('../middleware/validators');
const { uploadTaskFile } = require('../config/multer');

const router = express.Router();

router.post('/', authenticateToken, validateTask, createTask);
router.get('/', authenticateToken, getTasks);
router.get('/search', authenticateToken, searchTasks);
router.get('/:id', authenticateToken, getTask);
router.put('/:id', authenticateToken, updateTask);
router.delete('/:id', authenticateToken, deleteTask);
router.post('/:taskId/upload', authenticateToken, uploadTaskFile, require('../controllers/uploadController').uploadTaskFile);

module.exports = router;