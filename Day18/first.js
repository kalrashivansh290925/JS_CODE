// Global object 
// In chrome browse: Window // Global object name in chrome browser
// Node js: Global

// console.log("hello world");
// console.log(Math.random());
// console.log(globalThis.Math.random());
// console.log(global);
// // console.log(Window);
// console.log(global.Math.random());
// var a = 10;
// console.log(global.a);
// // When we use functions like setInterval(), new Object(), new String() etc, they are stored in global object, they asks for their functionality from global object 
// console.log(global);




// "use strict" is a directive in JavaScript that enables strict mode, which enforces stricter parsing and error handling
// NOTE - "use strict" MUST BE THE FIRST STATEMENT BEFORE THE EXECUTABLE CODE IN THE SCRIPT OR FUNCTION 


// Syntax using strict mode in a function 
// (function(){
// "use strict";
// function greet(){
//     console.log(this);
// };
// greet();
// })();
// console.log("Shivansh");



// // Now
// let a = 10;
// console.log(a);

// let obj = {
//     name: 21
// };

// Object.freeze(obj);
// obj.name = 30;
// console.log(obj);
// // Gives no error

// using strict 
"use strict"
let a = 10;
console.log(a);

let obj = {
    name: 21
};

Object.freeze(obj);
obj.name = 30;
console.log(obj);
// Gives error