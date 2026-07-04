console.log("A");
const fs = require("fs/promises");

async function readFile(){
    try{
        const data = await fs.readFile("data.txt","utf8");
        console.log(data);
    }
   catch(err){
     console.log("Error:", err);
   }
}
 readFile();
console.log("B");

console.log("start");
 process.nextTick(() => console.log("tick")); 
 Promise.resolve().then(() => console.log("promise")); 
 console.log("end");
console.log("1");
console.log("2");
console.log("3");
console.log("4");
console.log("5");
console.log("6");