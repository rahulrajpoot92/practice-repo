console.log("A");

const fs = require("fs");

fs.readFile("data.txt","utf8",(err,data)=>{
  if(err){
  console.log("error reading file", + err.message,+" " + err);
  return;
 }
 
  console.log("B");
  console.log(data);
 

});

console.log("C");