const TodoController = require('../../controllers/todo.controller');
const TodoModel = require('../../model/todo.model');
const httpMocks = require('node-mocks-http');
const newTodo = require('../mock-data/new-todo.json');
const toDoResponse = require('../mock-data/new-todo-response.json');

TodoModel.create = jest.fn();
let req, res, next;

beforeEach(() => {
    req = httpMocks.createRequest();
    res = httpMocks.createResponse();
    next = jest.fn();
});

describe('TodoController.createTodo', () => {
    beforeEach(() => {
        req.body = newTodo;
    })

    it('It should have a CreateTodo function', () => {
        expect(typeof TodoController.createTodo).toBe('function');
    });
    it('It should call TodoModel.create', () => {
        TodoController.createTodo(req, res, next);
        //expect(TodoModel.create).toHaveBeenCalled();
        expect(TodoModel.create).toHaveBeenCalledWith(newTodo)
    })
    it('It should return 201 response Code', async () => {
        await TodoController.createTodo(req, res, next);
        //expect(TodoModel.create).toHaveBeenCalled();
        expect(res.statusCode).toBe(201)
        expect(res._isEndCalled()).toBeTruthy();
    })
    it('It should return a response body', async () => {
        TodoModel.create.mockReturnValue(toDoResponse);
        await TodoController.createTodo(req, res, next);
        expect(res._getJSONData()).toStrictEqual(toDoResponse);
    })
    it('It should handle error', async () => {
        const errorMessage = { message: 'Something went wrong' };
        const rejectedPromise = Promise.reject(errorMessage);
        TodoModel.create.mockReturnValue(rejectedPromise);
        await TodoController.createTodo(req, res, next);
        expect(next).toHaveBeenCalledWith(errorMessage);
    })
});