//object skelton

// const mySym = Symbol("key1");
// const jsUser = {
//     name : "Arjun",
//     age : 18,
//     [mySym] : "myKey1",
//     IsLoggedIn : true,
//     address : "Lucknow",
//     LastLoginDays : ["Monday","Tuesday","Wednesday"]
// }
// console.log(jsUser.IsLoggedIn);
// console.log(jsUser.age);
// console.log(jsUser.mySym);


// let car = {
//     car: "Lamborgini",
//     model: "X5",
//     price: 52000
// };
// console.log(car["model"]);


// employee details
// let employee ={
//     name : "arjun",
//     department: "cse",
//     salary : 34999,
//     experince: 1
    
// }
// console.log(employee)



// band account

// let account ={
//     Name: "arjun",
//     accountNumber: 23493843,
//     ifsc: "IP00000",
//     balance: 5000
// }
// account.balance+=5000;
// console.log(account.balance);



// let user ={
//     name : "arjun",
//     followers : [
//         "rahul",
//         "Krishna",
//         "Ram"
//     ]
// }
// console.log(user.followers[2]);


// array ke andar object

// let product = [
//     {
//         name : "Laptop",
//         price : 50000
//     },
//     {
//         name: "mouse",
//         price: 500
//     }
// ]

// let student = {
//     name: "Arjun",
//     age :19,
//     greet: function(){
//         console.log("Hello !");
//     }
// }
// student.greet();



// object destructing

let student = {
    name: "Arjun Vishwkarma",
    age: 20,

};
console.log(student.age);


//object destructing
let {name, age}= student;
console.log(name);
console.log(age);

let {name:StudentName}= student;
console.log(StudentName);








