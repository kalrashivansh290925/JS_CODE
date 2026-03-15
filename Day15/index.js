// writable: false is done to prevent any accidental changes not to prevent any system being hacked 
// Once hacked the hacker have the access to the code he can easily chenge the writable property to true


// // for off loop
// const arr = [10,20,30,40];

// for (let value of arr)
// {
//     console.log(value);
// }

// let str = "SHIVANSH kalra is good";

// for(let value of str)
// {
//     console.log(value);
// }

// const obj = {
//     2:78,
//     name : "Pari",
//     1:4,
//     age: 17,
//     gender : "female" 
// };

// console.log(obj);

// // for(let value of obj){ // Gives error because object is not iterable 
// //     console.log(value);
// // }

// // If you have to iterate the object anyhow 
// for(let value of Object.values(obj)) // Returns array
//     console.log(value, "\n");

// for(let value of Object.keys(obj)) // Returns array, now key and value both can be printed
//     console.log(value, obj[value]);


// Array ke upar iterate karne ke aur tarike

// forEach

// let arr = [10, 20, 30, 40, 50];
// single argument : number (required)
// second argument : index (optional)
// third argument : array (optional)

// arr.forEach(callbackfunction)


// arr.forEach(function(num){ // extracts a call back function
//     console.log(num);
// });

// // How it works - arr sends values one by one to the function(arg) as argument and that arg is further used

// arr.forEach(num => {console.log(num)});
// arr.forEach((num, index, arr )=> console.log(num, index, arr));

// //  Modify the array

// arr.forEach((num, index, a) => {
//     a[index] = num*2;
// })
// console.log(arr);

// function greet(num){
//     console.log(num);
// };

// const greet = function(num){
//     console.log("HI");
// }

// arr.forEach(greet);



// filter - use to filter out a particular kindof value

// let arr = [10, 22, 33, 41, 50];

// const result = arr.filter((num)=>{
//     if(num%2 == 0)
//     return num;
// });

// const result = arr.filter(num => num%2==0);

// console.log(result);
// // arr.filter(callback function) // expects either true or false 
// // arr.filter(num, index, arr)

// const students = [
//     {name : "Rohan", age : 15, marks : 80},
//     {name : "Mohan", age : 74, marks : 40},
//     {name : "Sohan", age : 56, marks : 75},
//     {name : "Lohan", age : 28, marks : 76},
//     {name : "Kohan", age : 27, marks : 74}    
// ];
// // const result = students.filter(value => value.marks > 50);
// const result = students.filter(({marks})=> marks>50); // same output 

// console.log(result);



// MAP - modify the result. Expects that usko ap kuch return karvao. Map can be used to filter also by using if else statements 

// const arr = [1,2,5,6];

// const result = arr.map((num, index, arr)=>{
//     return num*num*index;
// }) 
// // In forEach result can not be made, i.e. not retuening of value happens in forEach\
// // const result = arr.forEach() ---- IS WRONG SYNTAX
// console.log(result);

// const arr = [1,2,5,6,4,3];
// const result = arr.filter((num)=> num%2 == 0).map((num)=>num*num).filter((v) => v%10==6);
// console.log(result);


// HOMEWORK - study about Reduce 