const express = require('express');
const mysql = require('mysql2');

const app = express();

app.use(express.urlencoded({ extended: true }));

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'web2'
});

db.connect((err) => {
    if (err) throw err;
    console.log('DB ok!');
});


// FŐOLDAL (READ)

app.get('/', (req, res) => {

    db.query('SELECT * FROM users', (err, rows) => {

        if (err) throw err;

        let html = `
        <!DOCTYPE html>
        <html lang="hu">
        <head>
            <meta charset="UTF-8">
            <title>CRUD</title>
        </head>
        <body>

        <h2>Kovács Szabolcs - EBKILY</h2>

        <p>
            <a href="/new">Új rekord felvitele</a>
        </p>

        <table border="1" cellpadding="5">
            <tr>
                <th>ID</th>
                <th>Firstname</th>
                <th>Lastname</th>
                <th>Login</th>
                <th>Műveletek</th>
            </tr>
        `;

        rows.forEach(user => {

            html += `
            <tr>
                <td>${user.id}</td>
                <td>${user.firstname}</td>
                <td>${user.lastname}</td>
                <td>${user.login}</td>
                <td>
                    <a href="/edit/${user.id}">Edit</a>
                    |
                    <a href="/delete/${user.id}">Delete</a>
                </td>
            </tr>
            `;

        });

        html += `
        </table>

        </body>
        </html>
        `;

        res.send(html);

    });

});


// ÚJ REKORD FORM

app.get('/new', (req, res) => {

    res.send(`
    <!DOCTYPE html>
    <html lang="hu">
    <head>
        <meta charset="UTF-8">
        <title>Új rekord</title>
    </head>
    <body>

        <h2>Kovács Szabolcs - EBKILY</h2>

        <form method="POST">

            <label>Firstname:</label>
            <input type="text" name="firstname" required>

            <br><br>

            <label>Lastname:</label>
            <input type="text" name="lastname" required>

            <br><br>

            <label>Login:</label>
            <input type="text" name="login" required>

            <br><br>

            <label>Password:</label>
            <input type="text" name="password" required>

            <br><br>

            <button type="submit">Mentés</button>

        </form>

        <br>

        <a href="/">Vissza</a>

    </body>
    </html>
    `);

});


// CREATE

app.post('/new', (req, res) => {

    const { firstname, lastname, login, password } = req.body;

    db.query(
        'INSERT INTO users (firstname, lastname, login, password) VALUES (?, ?, ?, SHA1(?))',
        [firstname, lastname, login, password],
        (err) => {

            if (err) throw err;

            res.redirect('/');
        }
    );

});


// EDIT FORM

app.get('/edit/:id', (req, res) => {

    db.query(
        'SELECT * FROM users WHERE id = ?',
        [req.params.id],
        (err, rows) => {

            if (err) throw err;

            const u = rows[0];

            res.send(`
            <!DOCTYPE html>
            <html lang="hu">
            <head>
                <meta charset="UTF-8">
                <title>Edit</title>
            </head>
            <body>

                <h2>Kovács Szabolcs - EBKILY</h2>

                <form method="POST">

                    <label>Firstname:</label>
                    <input
                        type="text"
                        name="firstname"
                        value="${u.firstname}"
                        required
                    >

                    <br><br>

                    <label>Lastname:</label>
                    <input
                        type="text"
                        name="lastname"
                        value="${u.lastname}"
                        required
                    >

                    <br><br>

                    <label>Login:</label>
                    <input
                        type="text"
                        name="login"
                        value="${u.login}"
                        required
                    >

                    <br><br>

                    <label>Új Password:</label>
                    <input
                        type="text"
                        name="password"
                        placeholder="Új jelszó"
                    >

                    <br><br>

                    <button type="submit">Módosítás</button>

                </form>

                <br>

                <a href="/">Vissza</a>

            </body>
            </html>
            `);

        }
    );

});


// UPDATE

app.post('/edit/:id', (req, res) => {

    const { firstname, lastname, login, password } = req.body;

    if (password && password.trim() !== '') {

        db.query(
            'UPDATE users SET firstname=?, lastname=?, login=?, password=SHA1(?) WHERE id=?',
            [firstname, lastname, login, password, req.params.id],
            (err) => {

                if (err) throw err;

                res.redirect('/');
            }
        );

    } else {

        db.query(
            'UPDATE users SET firstname=?, lastname=?, login=? WHERE id=?',
            [firstname, lastname, login, req.params.id],
            (err) => {

                if (err) throw err;

                res.redirect('/');
            }
        );

    }

});


// DELETE

app.get('/delete/:id', (req, res) => {

    db.query(
        'DELETE FROM users WHERE id = ?',
        [req.params.id],
        (err) => {

            if (err) throw err;

            res.redirect('/');
        }
    );

});

app.listen(4000, () => {
    console.log('Fut a szerver a 4000-es porton');
});