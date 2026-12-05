// SCOPE

// Global scope - #in C Global decaration - i.e. All do have the access to use these variables
// let a = 10;
// var b = 20;
// const c = 30;

// // Local scope(functional scope)
// function greet(){
//     let a = 10;
//     var b = 20;
//     const c = 30;
//     console.log(`Hello ${a}`);
// };

// greet();
// console.log(a); // Gives error since the variables are inside the function and can not be accessed anywhere, 


// // Block scope(if - else, for loop, while loop) - should only be accessed inside the block.
// if(true){
//     let a = 10;
//     var b = 20;
//     const c = 30;
// }
// console.log(b); // Can be accessed out of the block due to var 

// var f = 204;
// var f = 345; // No error 
// console.log(f);


// for(var i=0; i<5; i++)
// {
//     console.log("shivansh");
// }
// console.log(i); // no error, should show error bcz i was defined locally.

// for(let i=0; i<5; i++)
// {
//     console.log("shivansh");
// }
// console.log(i); //Shows error


// if(true){
//     let amount =30;//local scope
//     console.log(amount);
// }
// let amount = 20;//global scope

// console.log(a); // Gives error on using variable before defining 
console.log(c); // Gives undefined but no error 
const a = 20;
var c = 10; // This is because the in declaring with var the bariable gets stored in the global variable and considered that the variable goes up of the page.

// greet(); // In this syntax when function is defined, it can be called before declaring
// function greet()
// {
//     console.log("Hello Greet");
// }
// greet();

  // In this syntax function can not be called before declaring
// const meet = function(){
//     console.log("Hello meet");
// }
// meet();
