console.log("A");
const fs = require("fs/promises");

fs.readFile("data.txt","utf8")
.then((data)=>{
  console.log(data);  
})
.catch((err)=>{
    console.log("Error:", err);
})
console.log("B");

