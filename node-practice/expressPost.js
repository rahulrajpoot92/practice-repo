// const express = require("express");
// const app = express();


// console.log("File loaded");
// app.use(express.json());
// app.post("/login", (req, res) => {
//   console.log("Route hit");
//   console.log(req.body);
//   res.send("Done");
// });

// app.listen(3000, () => console.log("Server running"));
 
// const express = require('express');
// const app = express();

// app.use((req,res,next)=>{
//   console.log('middleware 1-before body');
//   next();
// });

// app.use(express.json());

// app.use((req,res,next)=>{
//   console.log('middleware 2-after body');
//   console.log(req.body);
//   next();
// });

// app.post('/login',(req,res)=>{
//   console.log('Route Handler');
//   console.log(req.body);
//   res.send('done');
// });

// app.listen(3000, () => console.log("Server running"));

// const express = require('express');
// const app = express();
// console.log(app);
// console.log(express);
// // console.log(express.json());
// app.get('/public',(req,res)=>{
//   res.send('public page');
// })

// app.post('/login',express.json(),(req,res)=>{
//   console.log(req.body);
//   res.send('login done');
// });

// app.listen(3000,()=>console.log('done'));

// function createCar() {
//   console.log("dsfmlkj");
//   return {
//     drive() {
//       console.log("driving");
//     }
//   };
// }
// const car  = createCar();
// //  createCar();
// car.drive();

const express = require('express');
const app = express();

app.get('/test',(req,res,next)=>{
  const error = new Error("something went wrong");
  next(error);
});

app.use((err,req,res,test)=>{
  console.log('Error Cought:',err.message);
  res.status(500).send('Server Error');
});

app.listen(3000,()=>{
  console.log('Server is running');
});

