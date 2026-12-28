const express = require('express'); const fs = require('fs'); const path = require('path'); const app = express();
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'home.html')));
app.get('/about', (req, res) => res.sendFile(path.join(__dirname, 'about.html')));
app.get('/contact', (req, res) => res.sendFile(path.join(__dirname, 'contact.html')));
app.listen(3006, () => console.log('Pages: http://localhost:3006'));
