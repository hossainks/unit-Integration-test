const request = require('supertest');
const app = require('../../app');
const newTodo = require('../mock-data/new-todo.json');
const healthEndpoint = '/health/';
const toDoEndpoint = '/todos/';

describe(`All Integration test`, () => {

    it('GET' + toDoEndpoint, async () => {
        const response = await request(app).get(toDoEndpoint);
        expect(response.statusCode).toBe(200);
        expect(Array.isArray(response.body) ).toBeTruthy();
        expect(response.body[0].title).toBeDefined();
        expect(response.body[0].title).toEqual("make First unit test");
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
});