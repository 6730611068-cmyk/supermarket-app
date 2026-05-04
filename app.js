const express = require('express');
const multer = require('multer');
const bodyParser = require('body-parser');
const mysql = require('mysql2');
const path = require('path');

const app = express();
const port = 3000;

const productRoutes = require('./routes/product.routes');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'supermarket'
});

db.connect((err) => {
    if (err) {
        throw err;
    }
    console.log('Connected to database');
});

global.db = db;

app.set('port', process.env.port || port);
app.set('views', __dirname + '/views');
app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', productRoutes);

app.listen(port, () => {
    console.log(`Server running on port: ${port}`);
});