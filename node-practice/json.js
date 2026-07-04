// const http = require('http');

// const server = http.createServer((req,res)=>{
//  if(req.method==='GET'&& req.url==='/user'){
//     const user ={
//         name : 'Rahul',
//         age : '24'
//     };
//     res.setHeader('content-type','application/json');
//     res.end(JSON.stringify(user));
//     // res.end(user);
//  }
//   else{
//     res.statusCode = 404;
//     res.end('not found');
//   }
// });

// server.listen(3000);

const http = require("http");

const server = http.createServer((req, res) => {

  res.setHeader("Content-Type", "application/json");

  if (req.method === "GET" && req.url === "/users") {
    res.end(JSON.stringify([
      { id: 1, name: "nycto" },
      { id: 2, name: "alex" }
    ]));
  }

  else if (req.method === "GET" && req.url === "/products") {
    res.end(JSON.stringify([
      { id: 1, name: "Book" },
      { id: 2, name: "Pen" }
    ]));
  }

  
  else if (req.method === "GET" && req.url === "/status") {

//     const serve = {
//         server : 'running',
//         time : new Date().toISOString(),
//     }
//    res.end(JSON.stringify(serve));

   res.end(JSON.stringify([
    {server :'running',time : new Date().toISOString()}
   ]));
  }
 
  else {
    res.statusCode = 404;
    res.end(JSON.stringify({ error: "Route not found" }));
  }
});

server.listen(3000, () => console.log("Server running"));
