const express = require('express');

const app = express();

// console.log(app.request);

app.get('/',(req,res)=>{
 res.send('Hello from express');
});

app.get('/about',(req,res)=>{
 res.send('About Page');
});

app.get('/user',(req,res)=>{
 res.send('User page');
});

app.get('/status',(req,res)=>{
 res.send('Server ok');
});

app.get('/time',(req,res)=>{
 res.send(new Date().toISOString());
});

app.get('/sum',(req,res)=>{
 console.log(req.query);
//  console.log(req.body);
 const a = Number(req.query.a);
 const b = Number(req.query.b);

 res.end(`Sum is :${a + b}`);
});

app.listen(3000, () => {
  console.log("Express server running on port 3000");
});