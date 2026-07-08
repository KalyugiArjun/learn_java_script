// let myDate = new Date();
// console.log(myDate);
// console.log(myDate.toString());
// console.log(myDate.toDateString());
// console.log(myDate.toISOString());
// console.log(myDate.toLocaleTimeString());
// console.log(typeof myDate);


// let myCreatedDate = new Date('2026, 4, 7');
// let myCreatedDate = new Date ("2026-04-07T10:30:00Z");
// console.log(myCreatedDate.toDateString());

// console.log(Math.floor(Date.now()/1000) );
// console.log(new Date().getMonth());

// let currentTime = new Date();

// console.log(currentTime);
// console.log(currentTime.getHours());
// console.log(currentTime.getTime());
// console.log(currentTime.getMonth()+1);
// console.log(currentTime.getFullYear());
// console.log(currentTime.getDay());



// digital clock banana

// function clock(){

//     let currentTime = new Date();

//     let hours = currentTime.getHours();

//     let min = currentTime.getMinutes();

//     let sec = currentTime.getSeconds();

//     console.log(hours + ":" + min + ":" + sec);


// }
// setInterval(clock, 1000);

// function clock(){
//     let time = new Date();

//     let h = time.getHours();

//     let m = time.getMinutes();

//     let s = time.getSeconds();

//     let session = "AM";
//     console.log(h + ":" + m + ":" + s + "" + session);

// }
// setInterval(clock,1000);


// set time out function

// setTimeout(function(){
//     console.log("Hello Arjun !");
// }, 1000);



// set interval function

// setInterval(function(){
//     console.log("Hello Arjun !");
// } , 1000);



// clear interval concept 

// let count = 0;

// let timer = setInterval(function(){
//     count++;
//     console.log(count);
//     if(count==5){
//         clearInterval(timer);
//     }

// }, 1000);



// countdown timer

// let time =  20;
// let timerr = setInterval(function(){
//     console.log(time);
//     time--;
//     if(time<0){
//         clearInterval(timerr);
//         console.log("Times Up !");
//     }
// }, 1000);



// console.log(Date.now());


// let start = Date.now();
// setTimeout(function(){
//     let end = Date.now();
//     console.log(end-start);
// },3000)


// date banana


// let d1= new Date("December 26, 2026");
// console.log(d1);
