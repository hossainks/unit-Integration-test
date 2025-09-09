const TodoController = require('../../controllers/todo.controller');
const TodoModel = require('../../model/todo.model');
const httpMocks = require('node-mocks-http');
const newTodo = require('../mock-data/new-todo.json');
const toDoResponse = require('../mock-data/new-todo-response.json');
const allTodos = require('../mock-data/all-todos.json');

TodoModel.create = jest.fn();
TodoModel.find = jest.fn();
let req, res, next;

beforeEach(() => {
    req = httpMocks.createRequest();
    res = httpMocks.createResponse();
    next = jest.fn();
});

describe('TodoController.getTodo', () => {
    it('It should have a GetTodo function', () => {
        expect(typeof TodoController.getTodo).toBe('function');

    })
    it('It should call TodoModel.find({{}})', async () => {
        await TodoController.getTodo(req, res, next);
        expect(TodoModel.find).toHaveBeenCalledWith({});
    })
    it('It should return a status code 200', async () => {
        await TodoController.getTodo(req, res, next);
        expect(res.statusCode).toBe(200)
        expect(res._isEndCalled()).toBeTruthy();
    })
    it('It should return a response body', async () => {
        TodoModel.find.mockReturnValue(allTodos);
        await TodoController.getTodo(req, res, next);
        expect(res._getJSONData()).toStrictEqual(allTodos);
    })
    it('It should handle error in getTodos', async () => {
        const errorMessage = { message: 'Something went wrong to get todos' };
        const rejectedPromise = Promise.reject(errorMessage);
        TodoModel.find.mockReturnValue(rejectedPromise);
        await TodoController.getTodo(req, res, next);
        expect(next).toHaveBeenCalledWith(errorMessage);
    })
})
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