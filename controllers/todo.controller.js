// controllers/todo.controller.js
const TodoModel = require('../model/todo.model');
const mockResponse = require('../test/mock-data/new-todo.json');

exports.createTodo = (req, res, next) => {
    const createdModel = TodoModel.create(req.body);
    res.status(201).json(createdModel);
}