const express = require('express');
const todoRouter = require('./routes/todo.routes');
const app = express();
const mongodb = require('./mongodb/mongodb.connect');

mongodb.connect();

app.use(express.json());
app.use('/todos', todoRouter);

app.get('/health', (req, res) => {
    res.status(200);
    res.json({ "Status": "OK" });
});

module.exports = app