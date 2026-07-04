function loginUser() {
  return new Promise(resolve => {
    setTimeout(() => {
      console.log("User logged in");
      resolve({ userId: 101 });
    }, 1000);
  });
}

// CASE 1️⃣ getProfile RETURNS A PROMISE (CORRECT CHAINING)
// function getProfile(userId) {
//   return new Promise(resolve => {
//     setTimeout(() => {
//       resolve({ id: userId, name: "Nycto" });
//     }, 1000);
//   });
// }


// CASE 2️⃣ getProfile RETURNS A NUMBER (NO ASYNC)
// function getProfile(userId) {
//   return userId * 10;
// }

// CASE 3️⃣ getProfile RETURNS NOTHING (undefined)
function getProfile(userId) {
  console.log("Profile fetched for", userId);
}

loginUser().then(user =>{
    return getProfile(user.userId);
})
.then(profile =>{
    console.log(profile);
});