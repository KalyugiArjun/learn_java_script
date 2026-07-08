const name = "arjun"
const repoCount = 50;
console.log(`Hi my ${name} and my repo is ${repoCount}`);

// accessing characters in string 
// console.log(name[0]);
// console.log(name.charAt(2));
// console.log(name.length);
// console.log(name.toUpperCase());
// console.log(name.toLowerCase());
// console.log(name.indexOf('r'));
// console.log(name.indexOf('z')); // if not found return -1   
// console.log(name.includes('j')); // return true or false
// console.log(name.__proto__);
// console.log(name.startsWith('a')); // return true or false
// console.log(name.endsWith('n'));        

// string methods}|
const name1= name.substring(0,3)
console.log(name1); 
const name2 = name.slice(0,3)
console.log(name2);
const name3 = name.slice(-4)
console.log(name3);     
const newName = name.replace('ar','kr')
console.log(newName);       
const newName2 = name.replaceAll('a','x')
console.log(newName2);  
const myBioData = "i am arjun. i am a web developer. i am learning js"
const myBioData2 = myBioData.replaceAll('a','x')
console.log(myBioData2);
const name5= "     arjun     "
console.log(name5.length);
const name6 = name5.trim()  
console.log(name6);
const name7 = name5.trimStart()
console.log(name7);
const name8 = name5.trimEnd()
console.log(name8);
console.log(name.split('')); // split by character
console.log(name.split(' ')); // split by space 
console.log(name.split('r')); // split by r
const myBioData3 = "i am arjun. i am a web developer. i am learning js"
console.log(myBioData3.split('.')); // split by dot
// template string or template literal
const myName = "arjun"
const myAge = 22
const myProfession = "web developer"    
const aboutMe = `
Hello, my name is ${myName}. I am ${myAge} years old and I work as a ${myProfession}.       
Nice to meet you!
`
console.log(aboutMe);   
