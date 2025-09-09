const express = require('express');
const router = express.Router();
const todoController = require('../controllers/todo.controller');

router.post('/', todoController.createTodo);
router.get('/', todoController.getTodo);
router.get('/:todoId', todoController.getTodoById);

module.exports = router;