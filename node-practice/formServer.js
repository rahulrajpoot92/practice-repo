// const http = require('http');
// const fs = require('fs');

// const server = http.createServer((req,res)=>{
//  console.log(req.method);
//  console.log(req.url);

// if(req.method==='GET'&& req.url=='/'){
//    const html = fs.readFileSync('form.html');
//    res.writeHead(200,{'content-type':'text/html'});
//    res.end(html);
// } 

//   else if(req.method=== 'GET' && req.url.startsWith('/get-user')){
//     const myURL = new URL(req.url,'http://localhost:3000');

//     const name = myURL.searchParams.get('name');
//     const age = myURL.searchParams.get('age');

//     res.end(`Name: ${name},Age:${age}`);
//   }

// else{
//     res.end('server not found');
// }
// });

// server.listen(3000,()=>{
//     console.log('server is running');
// })

// const http = require('http');
// const fs = require('fs');

// const server = http.createServer((req,res)=>{
//  if(req.method === 'GET' && req.url ==='/'){
//   const html = fs.readFileSync('form.html');
//   res.writeHead(200,{'content-type':'text/html'});
//   res.end(html);
//  }

//  else if(req.method === 'POST' && req.url === '/post-user'){
//    let body ="";

//   req.on('data',(chunk)=>{
//     body+=chunk;
//   });
  
//  req.on('end',()=>{
//     console.log(body);

//     const params = new URLSearchParams(body);
//     const name = params.get('name');
//     const age = params.get('age');

//     res.end(`POST-DATA -> Name: ${name},Age:${age}`);
//  });
//  }

// });

// server.listen(3000,()=>{
//  console.log('Server is running');
// });

const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {

  if (req.method === "GET" && req.url === "/") {
    const html = fs.readFileSync("form.html", "utf8");
    res.setHeader("Content-Type", "text/html");
    res.end(html);
  }

  else if (req.method === "POST" && req.url === "/sum") {
    let body = "";

    req.on("data", chunk => {
      body += chunk;
    });

    req.on("end", () => {
      const params = new URLSearchParams(body);
      const a = Number(params.get("a"));
      const b = Number(params.get("b"));

      res.end(`Sum is: ${a + b}`);
    });
  }

  else {
    res.statusCode = 404;
    res.end("Not Found");
  }
});

server.listen(3000, () => console.log("Server running"));
