"use strict";
let user1 = {
    name: "Rekha",
    age: 20,
    email: "rekha@gmail.com"
};
let user2 = {
    name: "shiva",
    age: null
};
function printUser(user) {
    let ageInfo = user.age === null ? "Age not provided" : user.age;
    let emailInfo = user.email ? user.email : "Email not provided";
    console.log(user.name + " - " + ageInfo + " , " + emailInfo);
}
printUser(user1);
printUser(user2);
