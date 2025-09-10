const TodoController = require('../../controllers/todo.controller');
const TodoModel = require('../../model/todo.model');
const httpMocks = require('node-mocks-http');
const newTodo = require('../mock-data/new-todo.json');
const toDoResponse = require('../mock-data/new-todo-response.json');
const allTodos = require('../mock-data/all-todos.json');

// TodoModel.create = jest.fn();
// TodoModel.find = jest.fn();
// TodoModel.findById = jest.fn();
// TodoModel.findByIdAndUpdate = jest.fn();
jest.mock("../../model/todo.model");

let todoId = "68bfee3969c09040caa1ebd3";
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
describe('TodoController.updateTodo', () => {
    it('It should have a UpdateTodo function', () => {
        expect(typeof TodoController.updateTodo).toBe('function');
    })
    it('should update with TodoModel.findByIdAndUpdate', async () => {
        req.params.todoId = todoId;
        req.body = newTodo;
        await TodoController.updateTodo(req, res, next);
        expect(TodoModel.findByIdAndUpdate).toHaveBeenCalledWith(todoId, newTodo, {
            new: true, useFindAndModify: false
        });
    })
    it('It should return json body and response code 200', async () => {
        TodoModel.findByIdAndUpdate.mockReturnValue(allTodos);
        await TodoController.updateTodo(req, res, next);
        expect(res.statusCode).toBe(200)
        expect(res._isEndCalled()).toBeTruthy();
        expect(res._getJSONData()).toStrictEqual(allTodos);
    })
    it('It should handle error in findById', async () => {
        const errorMessage = { message: 'Something went wrong' };
        const rejectedPromise = Promise.reject(errorMessage);
        TodoModel.findByIdAndUpdate.mockReturnValue(rejectedPromise);
        await TodoController.updateTodo(req, res, next);
        expect(next).toHaveBeenCalledWith(errorMessage);
    })
    it('It should return 404 if item not found', async () => {
        TodoModel.findByIdAndUpdate.mockReturnValue(null);
        await TodoController.updateTodo(req, res, next);
        expect(res.statusCode).toBe(404);
        expect(res._isEndCalled()).toBeTruthy();
    })
})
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
describe('TodoController.getTodobyId', () => {
    it('getTodoById should be defined', () => {
        expect(typeof TodoController.getTodoById).toBe("function");
    })
    it('It should call TodoModel.findById with route parameter', async () => {
        req.params.todoId = todoId;
        await TodoController.getTodoById(req, res, next);
        expect(TodoModel.findById).toHaveBeenCalledWith(req.params.todoId);
    })
    it('It should return json body and response code 200', async () => {
        TodoModel.findById.mockReturnValue(allTodos);
        await TodoController.getTodoById(req, res, next);
        expect(res.statusCode).toBe(200)
        expect(res._isEndCalled()).toBeTruthy();
        expect(res._getJSONData()).toStrictEqual(allTodos);
    })
    it('It should handle error in findById', async () => {
        const errorMessage = { message: 'Something went wrong to get todos' };
        const rejectedPromise = Promise.reject(errorMessage);
        TodoModel.findById.mockReturnValue(rejectedPromise);
        await TodoController.getTodoById(req, res, next);
        expect(next).toHaveBeenCalledWith(errorMessage);
    })
    it('It should return 404 if item not found', async () => {
        TodoModel.findById.mockReturnValue(null);
        await TodoController.getTodoById(req, res, next);
        expect(res.statusCode).toBe(404);
        expect(res._isEndCalled()).toBeTruthy();
    })
})
describe('TodoController.deleteTodo', () => {
    it('It should have a UpdateTodo function', () => {
        expect(typeof TodoController.deleteTodo).toBe('function');
    })
    it('should delete with TodoModel.findByIdAndDelete', async () => {
        req.params.todoId = todoId;
        await TodoController.deleteTodo(req, res, next);
        expect(TodoModel.findByIdAndDelete).toHaveBeenCalledWith(todoId);
    })
    it('It should return response code 200', async () => {
        const deletedTodo = { id: "123", title: "Test todo" };
        TodoModel.findByIdAndDelete.mockReturnValue(deletedTodo);
        await TodoController.deleteTodo(req, res, next);
        expect(res.statusCode).toBe(200)
        expect(res._isEndCalled()).toBeTruthy();
    })
    it('It should handle error in findById', async () => {
        const errorMessage = { message: 'Something went wrong' };
        const rejectedPromise = Promise.reject(errorMessage);
        TodoModel.findByIdAndDelete.mockReturnValue(rejectedPromise);
        await TodoController.deleteTodo(req, res, next);
        expect(next).toHaveBeenCalledWith(errorMessage);
    })
    it('It should return 404 if item not found', async () => {
        TodoModel.findByIdAndDelete.mockReturnValue(null);
        await TodoController.deleteTodo(req, res, next);
        expect(res.statusCode).toBe(404);
        expect(res._isEndCalled()).toBeTruthy();
    })
})