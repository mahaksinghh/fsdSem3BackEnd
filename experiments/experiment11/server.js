const express = require('express'); const app = express();
app.get('/', (req,res)=>res.send('Node app is running inside Docker'));
app.listen(3011,()=>console.log('Docker app: http://localhost:3011'));
