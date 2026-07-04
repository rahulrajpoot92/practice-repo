

// Promise.all([
//   p1.catch(err => err),
//   p2.catch(err => err),
//   p3.catch(err => err)
// ]).then(results => console.log(results));

function task1() {
  return new Promise(resolve => setTimeout(() => resolve("Result 1"), 1000));
    return new Promise((_,reject) => setTimeout(() => reject("Result 1"), 1000));

}

function task2() {
  // return new Promise(resolve => setTimeout(() => resolve("Result 2"), 500));
  return new Promise((_,reject) => setTimeout(() => reject("Result 2"), 500));
}

function task3() {
  return new Promise(resolve => setTimeout(() => resolve("Result 3"), 1500));
    // return new Promise((_,reject) => setTimeout(() => reject("Result 3"), 1500));

}

// 0 :-> this is a nesting (using then/catch)
// task1()
// .then(r1 => {
//   task2()
//   .then(r2 => {
//     task3()
//     .then(r3 => {
//       console.log(r1, r2, r3);
//     });
//   });
// });

//  1 :-> This is a sequential chaining (using then/catch)
// task1().then(r1 => {
//     console.log(r1);
//     return task2();
//   })
//   .then(r2 => {
//     console.log(r2);
//     return task3();
//   })
//   .then(r3 => {
//     console.log(r3);
//   })
// .catch(err => console.log("Sequential Chaining Error: ",err));


// 2 :-> This is a parallel chaining (using then/catch)
// task1()
//   .then(r1 => console.log(r1))
//   .catch(err => console.log("task1 error:", err));

// task2()
//   .then(r2 => console.log(r2))
//   .catch(err => console.log("task2 error:", err));

// task3()
//   .then(r3 => console.log(r3))
//   .catch(err => console.log("task3 error:", err));


// 3:-> These are 4 methods of Promises (using then/catch)
// Promise.all([task1(),task2(),task3()])
// .then(result => console.log("Promise.all Result:", result))
// .catch(err => console.log("Promise.all Error:",err));


// Promise.race([task1(), task2(), task3()])
//   .then(result => console.log("Promise.race Winner:", result))
//   .catch(err => console.log("Promise.race Error:", err));


// Promise.allSettled([task1(),task2(),task3()])
// .then(result => console.log("Promise.allSettled Result:", result))
// .catch(err => console.log("Promise.allSettled Error:",err));


// Promise.any([task1(), task2(), task3()])
//   .then(result => console.log("Promise.any Result:", result))
//   .catch(err => console.log("Promise.any Error:",err));
 


//  note :-> this is a async/await 

// 1 :-> This is a sequential chaining (using asyn /await)

// async function runSequentialAsync(){
//   try{
//     const r1 = await task1();
//     console.log(r1);
//     const r2 = await task2();
//      console.log(r2);
//     const r3 = await task3();
//     console.log(r3);

//     // const r1 = await task1();
//     // const r2 = await task2();
//     // const r3 = await task3();
//     // console.log(r1,r2,r3); 
//   }
//   catch(err){
//     console.log("Sequential Chaining Error: ",err);
//   }
// }

// runSequentialAsync();

// 2 :-> This is a parallel chaining 

// async function runParallelAsync(){
// try{
// const p1 = task1();
// const p2 = task2();
// const p3 = task3(); // start all

// const r1 = await p1;
// const r2 = await p2;
// const r3 = await p3; // wait for all

// console.log(r1, r2, r3);
// }
//  catch(err){
//   console.log("parallel chaining Errror :",err);
//  }
// }

// runParallelAsync();


// 3:-> There are 4 methods of promise using async/await

 async function runPromiseAllAsync(){
  try{
  const result = await Promise.all([
    task1(),
    task2(),
    task3()
  ]);
  console.log("Promise.all Winner:", result);
  }
  catch(err){
 console.log("Promise.all Error :",err);
  } 
 }

 runPromiseAllAsync();


 async function runPromiseRaceAsync(){
  try{
   const result = await Promise.race([
    task1(),
    task2(),
    task3()
  ]);
  console.log("Promise.race Winner:", result);
  }
 catch(err){
  console.log("Promise race error:",err);
 }
}

runPromiseRaceAsync();


async function runPromiseAllSettledAsync(){
  try{
   const result = await Promise.allSettled([
    task1(),
    task2(),
    task3()
  ]);
  console.log("Promise.allSettled Result:", result);
  }
 catch(err){
  console.log("Promise allSettled error:",err);
 }
}

runPromiseAllSettledAsync();


async function runPromiseAnyAsync(){
  try{
   const result = await Promise.any([
    task1(),
    task2(),
    task3()
  ]);
  console.log("Promise.any Winner:", result);
  }
 catch(err){
  console.log("Promise any error:",err);
 }
}

runPromiseAnyAsync();