const express = require('express');
const mongoose = require('mongoose');

const app = express();

app.use(express.json());

mongoose.connect(
    'mongodb://127.0.0.1:27017/rest'
);

const routes =
require('./routes/studentRoutes');

app.use('/', routes);

app.listen(4000, () => {
    console.log('REST szerver fut');
});

/*
curl http://localhost:4000/stud

curl http://localhost:4000/stud/ID

curl -X POST http://localhost:4000/stud ^
-H "Content-Type: application/json" ^
-d "{\"name\":\"Mary Cooper\",\"course\":\"Biology\",\"age\":22}"

curl -X PUT http://localhost:4000/stud/ID ^
-H "Content-Type: application/json" ^
-d "{\"name\":\"Mary Cooper\",\"course\":\"Biology\",\"age\":23}"

curl -X DELETE http://localhost:4000/stud/ID
*/