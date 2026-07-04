console.log(1);

setTimeout(() => {
  console.log(2);
  Promise.resolve().then(() => console.log(3));
}, 0);

Promise.resolve().then(() => {
  console.log(4);
  setTimeout(() => console.log(5), 0);
});

process.nextTick(() => {
  console.log(6);
  Promise.resolve().then(() => console.log(7));
});

setImmediate(() => {
  console.log(8);
  process.nextTick(() => console.log(9));
});

console.log(10);
