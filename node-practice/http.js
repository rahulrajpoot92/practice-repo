// const http = require('http');

// const server = http.createServer((req, res) => {
//   // Log all request headers
//   console.log('Request Headers:', req.headers);

//   // Get specific headers (case-insensitive)
//   const userAgent = req.headers['user-agent'];
//   const acceptLanguage = req.headers['accept-language'];

//   res.writeHead(200, { 'Content-Type': 'text/plain' });
//   res.end(`User-Agent: ${userAgent}\nAccept-Language: ${acceptLanguage}`);
// });

// server.listen(3000);

// const http = require('http');

// const server = http.createServer((req, res) => {
//   // Get the URL and HTTP method
//   const { url, method } = req;

//   res.writeHead(200, { 'Content-Type': 'text/plain' });
//   res.end(`You made a ${method} request to ${url}`);
// });

// server.listen(3000, () => {
//   console.log('Server running at http://localhost:3000/');
// });

// const { resolveSoa } = require("dns");
// const http = require("http");

// const server = http.createServer((req, res) => {
//   console.log("Request received");
//   console.log("URL:", req.url);
//   console.log("METHOD:", req.method);
  
  
//   if(req.url ==="/"){
//     res.statusCode = 200;
//     res.setHeader("Content-Type" , "text/html");
     
//     // or  res.writeHead(200,{"Content-Type","text/html"});
//     res.end("<h1>Home Page</h1>");
//   }

//   else if(req.url ==="/about"){
//   res.writeHead(200,{"content-type" : "text/plain"});
//    res.end("<h1>About Page</h1>");
//   }

//   else if(req.url ==="/data"){
//     res.writeHead(200,{"Content-Type":"text/json"});
//     res.end("this is a data");
//   }

//   else{
//    res.statusCode = 400;
//    res.end("Page not found");
//   }
// });

// server.listen(3000, () => {
//   console.log("Server started");
// });

const http = require("http");

const server = http.createServer((req, res) => {

const myURL = new URL(req.url, "http://localhost:3000");
if (req.url === "/favicon.ico") {
  res.end();
  return;
} 
  // console.log("req",req);
  console.log("myURL",myURL);
  console.log("URL:", req.url);                  //  so the req.url = myURL.pathname(requested route or api endpoint) + myURL.search(query parameter)
  console.log("Search:",myURL.search);          //   this method give a string of query parameter
  console.log("searchParams:",myURL.searchParams);  // this method give a obejct of query parameter
  console.log("Path:", myURL.pathname);             // this method give last resouce locator which client is requested
  console.log("id:", myURL.searchParams.get("id"));
  console.log("name:", myURL.searchParams.get("name"));
  console.log("Request Method:"+myURL.method);

  res.end("Check terminal");
});

server.listen(3000, () => console.log("Server running"));

// const http = require('http');

// const server = http.createServer((req,res)=> {
 
// const myURL = new URL(req.url,'http://localhost:3000');

// const a = Number(myURL.searchParams.get('a'));
// const b = Number(myURL.searchParams.get('b'));


// if (isNaN(a) || isNaN(b)) {
//   res.end("Invalid numbers");
//   return;
// }

// if(myURL.pathname ==='/sum'){
//   const sum = a + b;
//   res.end('sum is: '+ sum);
// } 
//  else if(myURL.pathname ==='/subtract'){
//    const subtract = a - b;
//    res.end('subtract is: ' + subtract)
//  }
//  else if(myURL.pathname ==='/multiply'){
//   const multiply = a * b;
//   res.end('multiply is:' +multiply);
//  }
//  else if(myURL.pathname ==='/divide'){
//   const divide = a / b;
//   res.end('divide is: '+divide);
//  }
//  else{
//  res.end('Router not found');
//  }
// });

// server.listen(3000,()=>{
//   console.log('server is running');
// });

// const http = require('http');

// const server = http.createServer((req,res)=>{

//    console.log('Request Method:',req.method);
//    console.log('Req url:',req.url);

//   if (req.method === "POST" && req.url === "/sum") {

//     let body = "";

//     req.on("data", chunk => {
//       body += chunk;
//     });

//     req.on("end", () => {
//       console.log(body); // a=10&b=2

//       const params = new URLSearchParams(body);
//       console.log('urlSearchParam:'+params); 
//       const a = Number(params.get("a"));
//       const b = Number(params.get("b"));

//       res.end("Sum is: " + (a + b));
//       // res.end(body);
//     });

//   } else {
//     res.end("Route not found");
//   }
// });

// server.listen(3000, () => console.log("Server running"));