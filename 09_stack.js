//stack and heap are two types of data structures used in programming to manage memory and organize data.


let myName = "Arjun";
let anotherName = myName;

anotherName = "Arjun Kumar";
console.log(myName);
console.log(anotherName);

let user = {
    name : "Arjun",
    age : 12
}
let userTwo = user;
userTwo.name = "Arjun Kumar";

console.log(user.name);
console.log(userTwo.name);