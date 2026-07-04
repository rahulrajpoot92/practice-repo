// function add(a,b){
//     console.log(a+b);
// }

// module.exports = add;

// module.exports = function add(a,b){
//     console.log(a+b);
// }

// module.exports = function multiply(a,b){
//     console.log(a * b);
// }

// method of exporting multiple function
//method 1

// module.exports = {
//   add : function (a,b){console.log(a+b);},
//   multiply : function (a,b){console.log(a * b);}
// };

//method 2
// module.exports = {
//   add (a,b){console.log(a+b);},
//   multiply (a,b){console.log(a * b);}
// };

// async function normalFunc() {
//   return 10;
// }

// console.log(normalFunc());

async function asyncError() {
  throw "Something went wrong";
}

asyncError();