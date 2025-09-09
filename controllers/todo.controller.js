// controllers/todo.controller.js
const TodoModel = require('../model/todo.model');
const mockResponse = require('../test/mock-data/new-todo.json');

exports.createTodo = async (req, res, next) => {
    try {
        const createdModel = await TodoModel.create(req.body);
        res.status(201).json(createdModel);
    } catch (error) {
        next(error);
    }
}
exports.getTodo = async (req, res, next) => {
    try {
        const todo = await TodoModel.find({});
        res.status(200).json(todo);
    } catch (error) {
        next(error);
    }
}