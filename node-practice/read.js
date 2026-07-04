// const fs = require("fs");
// // const data = fs.readFileSync("data.txt");
// // console.log(data);

console.log("Starting");

 const fs = require("fs");
// const data = fs.readFileSync("data.txt","utf8");
// console.log(data);
fs.readFile("data.txt","utf8",(err,data)=>{
 if(err){
  console.log("error reading file", + err.message + err);
  return;
 }
  console.log(data);
});
console.log("Ending");

console.log("1 Start");

setTimeout(()=>{
 console.log("2 Timeoutcallback");
},0);

fs.readFile("data.txt","utf8",(err,data)=>{
 if(err){
  console.log(err);
 }
 console.log("3 fs.readfilecallback");
});

console.log("4 End");

fs.readFile("data.txt","utf8",(err,data)=>{
  console.log(5)
});