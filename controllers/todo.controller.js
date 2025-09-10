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
exports.getTodoById = async (req, res, next) => {
    try {
        const todo = await TodoModel.findById(req.params.todoId);
        if (todo) {
            res.status(200).json(todo);
        } else {
            res.status(404).json({ message: 'Todo not found' });
        }
    } catch (error) {
        next(error);
    }
}
exports.updateTodo = async (req, res, next) => {
    try {
        const todo = await TodoModel.findByIdAndUpdate(req.params.todoId, req.body, {
            new: true, useFindAndModify: false
        });
        if (todo) {
            res.status(200).json(todo);
        } else {
            res.status(404).json({ message: 'Todo not found' });
        }
    } catch (error) {
        next(error);
    }
}

exports.deleteTodo = async (req, res, next) => {
    try {
        const todo = await TodoModel.findByIdAndDelete(req.params.todoId);
        if (todo) {
            res.status(200).json({ message: 'Todo deleted successfully' });
        } else {
            res.status(404).json({ message: 'Todo not found' });
        }
    } catch (error) {
        next(error);
    }
}