// controllers/todo.controller.js
const TodoModel = require('../model/todo.model');
const mockResponse = require('../test/mock-data/new-todo.json');

exports.createTodo = async (req, res, next) => {
    const createdModel = await TodoModel.create(req.body);
    res.status(201).json(createdModel);
}