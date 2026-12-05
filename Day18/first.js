// Global object 
// In chrome browse: Window // Global object name in chrome browser
// Node js: Global

console.log("hello world");
console.log(Math.random());
console.log(globalThis.Math.random());
console.log(typeof global);
console.log(typeof Window);
console.log(global.Math.random());

// 1. globalThis.Math.random()
// What it does: Introduced in ES2020, globalThis provides a standard, universal way to access the global scope across any JavaScript environment (Browser, Node.js, Web Workers, etc.).
// Result: Since Math exists globally in both environments, both will log a pseudo-random floating-point number between 0 (inclusive) and 1 (exclusive).
// 2. typeof global
// In Node.js: global is the global object (equivalent to window in browsers). Since it exists and is an object, typeof global returns "object".
// In Browser: global is not defined in standard browsers. The typeof operator safely checks undeclared identifiers without throwing a ReferenceError, returning "undefined".
// 3. typeof Window (Note the capital 'W')
// In Browser: Window is the constructor interface/class for the window object (window instanceof Window === true). Because constructors/classes are functions in JS, typeof Window returns "function".
// (Tip: If it were lowercase window, it would return "object").

// In Node.js: There is no DOM or browser window, so Window does not exist. typeof Window returns "undefined".

var a = 10;
console.log(global.a);
// When we use functions like setInterval(), new Object(), new String() etc, they are stored in global object, they asks for their functionality from global object 
console.log(global);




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
// "use strict"
// let a = 10;
// console.log(a);

// let obj = {
//     name: 21
// };

// Object.freeze(obj);
// obj.name = 30;
// console.log(obj);
// // Gives error