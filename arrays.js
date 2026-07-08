// Arrays

// const arrays = [2,4,6,8,10]
// console.log(arrays[1]);

// arrays.push(12);
// console.log(arrays);

// console.log(arrays.pop());
// console.log(arrays);


// arrays.unshift(0);
// console.log(arrays);

// arrays.shift(39);
// console.log(arrays);


// console.log(arrays.includes(2));
// console.log(arrays.indexOf(1));

// console.log(arrays.length);
// console.log(arrays[arrays.length - 1]);

// arrays[3] = 5;
// console.log(arrays);

// console.log(arrays.includes(4));


// let fruits = ["banana", "apple", "orange", "grapes"]
// for(let i = 0; i<fruits.length; i++){
//     console.log(fruits[i]);
// }
// for (fruit of fruits){
//     console.log(fruit);
// }



// instagram feed

// let posts =[{
//     username: "Arjun Vishwkarma",
//     post: "This is my first post",
//     likes : 100
// },
// {
//     username: "Krishna Vishwkarma",
//     post: "This is my second post",
//     likes: 300
// },
// {
//     username: "Rohit Vishwkarma",
//     post: "This is my third post",
//     likes: 500
// }];

// posts.forEach(function(post){
//     console.log(post.username);
//     console.log(post.likes);
// })




// amazon cart

// let cart =[{
//     name: "Iphone 14",
//     price : 343300

// },
// {
//     name: "moto g33",
//     price: 22000
// },
// {
//     name: "boat airdopes",
//     price: 300
// }


// ];

// let total = 0;

// cart.forEach(function(item){
//     total += item.price;
// });

// console.log(total);


//bank transaction

// let transactions = [
// 500,
// -200,
// 1000,
// 4888,
// -3444

// ];
// let balance = 0;
// transactions.forEach(function(tansaction){
// balance += tansaction;    
// });
// console.log(balance);



const Friuts = ["banana", "Apple"];
const vegetables = ["tomato", "potato"];
const items = [...Friuts, ...vegetables];
console.log(items);

const items2 = Friuts.concat(vegetables);
console.log(items2);



