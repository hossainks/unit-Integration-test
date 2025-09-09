const request = require('supertest');
const app = require('../../app');
const newTodo = require('../mock-data/new-todo.json');
const healthEndpoint = '/health/';
const toDoEndpoint = '/todos/';

describe(`All Integration test`, () => {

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
});