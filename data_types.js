// primitive
//  7types : string number boolean null undefined symbol BIgInt
// null ka type object hota hai 
//  string ka type function hota hai
//  
const score = 100
const scoreValue = 20.3
const isLoggedIn = false
const outsideTemp = null
let userEmail;
const id = Symbol('23')
const anotherId= Symbol('23')
console.log(id == anotherId);


// reference type or non primitiye
// array,objects, functions

const hero = ["saktiman", "arjun"]
let myObj = {
    // name = "arjun"
    // age = 22,
}


const myfunction = function(){
    console.log("hello bhai");
   
    
    
}
 console.log(typeof null);
 console.log(typeof String);
 console.log(typeof Boolean);
 console.log(typeof undefined);
//  console.log(typeof function);





//  memory in js 
// 1 stack (use in primitive)
// 2 heap (use in nonprimitive)

let myName = "arjun"
let anotherName = myName
console.log(anotherName);



// example of heap 
let userOne = {
    email ="user@google.com",
    upi = "user@ybl",
}
let UserTwo = {
    email ="user@google.com",
    upi = "user@ybl"
}