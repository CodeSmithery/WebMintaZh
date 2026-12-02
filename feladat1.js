const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }));

app.get('/oldal1', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="hu">
        <head>
            <meta charset="UTF-8">
            <title>Minta ZH</title>
        </head>
        <body>

            <h2>Kovács Szabolcs - EBKILY</h2>

            <form action="/oldal1" method="POST">

                <label for="nev">Név:</label>
                <input
                    id="nev"
                    type="text"
                    name="nev"
                    placeholder="Írd ide a neved"
                    required
                >

                <br><br>

                <label for="city">Városok:</label>

                <select id="city" name="city">
                    <option value="Budapest" selected>Budapest</option>
                    <option value="Madrid">Madrid</option>
                    <option value="Berlin">Berlin</option>
                    <option value="London">London</option>
                    <option value="Paris">Paris</option>
                </select>

                <br><br>

                <input type="submit" value="Küldés">

            </form>

        </body>
        </html>
    `);
});

app.post('/oldal1', (req, res) => {

    res.send(`
        <!DOCTYPE html>
        <html lang="hu">
        <head>
            <meta charset="UTF-8">
            <title>Eredmény</title>
        </head>
        <body>

            <h2>Kovács Szabolcs - EBKILY</h2>

            <p><strong>Név:</strong> ${req.body.nev}</p>
            <p><strong>City:</strong> ${req.body.city}</p>

            <a href="/oldal1">Vissza</a>

        </body>
        </html>
    `);

});

app.listen(3000, () => {
    console.log('Fut a szerver a 3000-es porton');
});