const mongoose = require('mongoose');
const todoSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    done: {
        type: Boolean,
        required: true
    }
})

const TodoModel = mongoose.model('Todo', todoSchema);
// console.log(typeof TodoModel);
module.exports = TodoModel