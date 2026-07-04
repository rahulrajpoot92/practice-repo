 console.log("A");

const fs = require("fs");
const data = fs.readFileSync("data.txt","utf8");

console.log("B");

console.log(data);

console.log("C");

