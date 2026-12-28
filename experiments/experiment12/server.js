const express = require('express'); const app = express(); app.use(express.json());
let students = [{id:1,name:'Mahak',course:'B.Tech'}];
app.get('/api/students',(req,res)=>res.json(students));
app.post('/api/students',(req,res)=>{const s={id:students.length+1,...req.body}; students.push(s); res.status(201).json(s);});
app.put('/api/students/:id',(req,res)=>{const s=students.find(x=>x.id==req.params.id); if(!s)return res.status(404).send('Not found'); Object.assign(s,req.body); res.json(s);});
app.delete('/api/students/:id',(req,res)=>{students=students.filter(x=>x.id!=req.params.id);res.send('Student deleted');});
app.listen(3012,()=>console.log('SMS API: http://localhost:3012'));
