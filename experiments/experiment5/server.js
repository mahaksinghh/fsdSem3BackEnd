const express = require('express');
const app = express(); app.use(express.json());
let students = [{ id: 1, name: 'Mahak' }];
app.get('/students', (req, res) => res.json(students));
app.post('/students', (req, res) => { const s = { id: students.length + 1, name: req.body.name }; students.push(s); res.status(201).json(s); });
app.put('/students/:id', (req, res) => { const s = students.find(x => x.id == req.params.id); if (!s) return res.status(404).send('Not found'); s.name = req.body.name; res.json(s); });
app.delete('/students/:id', (req, res) => { students = students.filter(x => x.id != req.params.id); res.send('Student deleted'); });
app.listen(3005, () => console.log('Routes: http://localhost:3005'));
