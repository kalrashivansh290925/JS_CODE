/* This keyword in js is a special keyword that refers to 
the context in which the current code is being executed*/
// Its value depend on how the function where "this" is used is called 



// // *****1: GLOBAL CONTEXT (Outside any function)
// // In browsers: Window 
// // In Node JS: Module's exports object

// // THIS keyword 
// let a = 10;
// const b = 20;

// console.log(this); // Module exports object


// // Aaj jo bhi padhenege browaer ke context mein padhenge, 
// // node js ke context mein its our homework


// *****2: INSIDE A FUNCTION

// i: (Non-Strict mode) - NOTE - by default JS non strict mode mein hi chalta hai. 
// When this is used inside regular function it refers to global object 

// ii: (Strict mode) - 
// This will bw undefined inside a function


// "use strict"
// function greet(){
//     console.log(this);
// };

// greet();
// globalThis.greet();
// window.greet();


// // *****3: Inside a method (object context)
// // 

// const obj = {
//     name: "K",
//     age:6,
//     greet: function(){
//         console.log(this); // Here this keyword is used to define the object obj
//     }
// };
// obj.greet();


// **************************

// Arrow function don't have their own "this".
// Instead, they inherit "this" from the surrounding(lexical) scope 
// "use strict";

// let obj1 = {
//     name: "India",
//     age: 78,
//     greet: ()=> console.log(this)
// }
// obj1.greet();
// // Here 'this' comes from the global scope because arrow functions do not bind their own 'this'.

// Note - function ke andar banaya koi var global scope ka part nahi banta  

// let obj2 = {
//     name: "India",
//     age: 78,
//     greet: function(){  // Functional scope 
        
//         let ab = () => {
//             console.log(this); // Here, this keyword points the obj2, bcz arrow function do not have its own "this" keyword 
//         };

//         ab();
//     }
// }
// obj1.greet();


// In a Constructor or class
// In constructor and classes "this" refers to the instance of object being created.        

class Person{
    constructor(name, age){
        this.name = name;
        this.name = age;
    }
};

let a = new Person("Shivansh", 20);
console.log(a);
console.log(typeof a);


// IF THIS LECTURE WHILE REVISING IS CRITICAL, JUST GO AND WATCH THE LECTURE AGAIN