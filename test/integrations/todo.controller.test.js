const request = require('supertest');
const app = require('../../app');
const newTodo = require('../mock-data/new-todo.json');
const updateTodo = require('../mock-data/upDateTodo.json');
const healthEndpoint = '/health/';
const toDoEndpoint = '/todos/';

let firstTodo;
let nonExistingTodoId = "68bfee3969c06540caa1ebd3";
describe(`All Integration test`, () => {

    it('GET' + toDoEndpoint, async () => {
        const response = await request(app).get(toDoEndpoint);
        expect(response.statusCode).toBe(200);
        expect(Array.isArray(response.body)).toBeTruthy();
        expect(response.body[0].title).toBeDefined();
        expect(response.body[0].title).toEqual("make First unit test");
        firstTodo = response.body[0];
        lastToDo = response.body[response.body.length - 1];
    });

    it('Update todo by ID' + toDoEndpoint, async () => {
        const response = await request(app).put(toDoEndpoint + lastToDo._id).send(updateTodo);
        expect(response.statusCode).toBe(200);
        expect(typeof response.body).toBe('object');
        expect(response.body.title).toBe(updateTodo.title);
        expect(response.body.done).toBe(updateTodo.done);
    });

    it('Update todo by ID' + toDoEndpoint, async () => {
        const response = await request(app).get(toDoEndpoint + firstTodo._id);
        expect(response.statusCode).toBe(200);
        expect(typeof response.body).toBe('object');
        expect(response.body.title).toBe(firstTodo.title);
        expect(response.body.done).toBe(firstTodo.done);
    });
    it('Should return 404 on invalid ID' + toDoEndpoint, async () => {
        const response = await request(app).get(toDoEndpoint + "68bfee3969c06540caa1ebd3");
        expect(response.statusCode).toBe(404);
        expect(response.body.message).toBe("Todo not found");
    });
    it('HealthZ', async () => {
        const response = await request(app).get(healthEndpoint);
        expect(response.statusCode).toBe(200);
        expect(response.body.Status).toEqual("OK");
    });

    it('POST', async () => {
        const response = await request(app).post(toDoEndpoint).send(newTodo);
        expect(response.statusCode).toBe(201);
        expect(response.body.title).toEqual(newTodo.title);
        expect(response.body.done).toEqual(newTodo.done);
    });
    it('should return 500 on malformed data with POST', async () => {
        const response = await request(app).post(toDoEndpoint).send({ "title": "Missing Done properety" });
        expect(response.statusCode).toBe(500);
        expect(response.body.message).toEqual('Todo validation failed: done: Path `done` is required.');
    });

    it('Delete todo by ID' + toDoEndpoint, async () => {
        const response = (await request(app).delete(toDoEndpoint + lastToDo._id));
        expect(response.statusCode).toBe(200);
        expect(typeof response.body).toBe('object');
        expect(response.body.message).toBe("Todo deleted successfully");
    });

    it('HTTP Delete 404' + toDoEndpoint, async () => {
        const response = await request(app).delete(toDoEndpoint + nonExistingTodoId);
        expect(response.statusCode).toBe(404);
        expect(response.body.message).toBe("Todo not found");
    });
});