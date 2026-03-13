const path = require('path');
//port config
const port = 3001;
//express config
const exp = require('express');
//config the server application
const app = exp();

app.use(exp.urlencoded({ extended: true }));
app.use(exp.json());
app.use(exp.static('public'));

app.get('/api', (req, res) => {
	res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

let storedName = '';

app.post('/api/greet', (req, res) => {
	storedName = req.body.name || 'Guest';
	res.redirect(`/api/greet?name=${encodeURIComponent(storedName)}`);
});

app.get('/api/greet', (req, res) => {
	const name = req.query.name || storedName || 'Guest';
	res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8"/>
      <title>Hello, ${name}!</title>
    </head>
    <body>
      <h1>Hello, ${name}!</h1>
      <a href="/api">Go Back</a>
    </body>
    </html>
  `);
});

app.listen(port, () => {
	console.log(`Server running at http://localhost:${port}`);
});