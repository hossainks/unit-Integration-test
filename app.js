const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.status(200);
    res.json({ "Status": "OK" });
});

app.listen(3000, () => {
    console.log('Example app listening on port 3000!');
});