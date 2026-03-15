// JS is a synchronous single threaded language 

// var x = 10;
// let y = 20;
// const z = 30;

// console.log(x);
// console.log(y);
// console.log(z); // Gives error - cannot access 'y' before initialization
// console.log(w); // Gives error - z is  not defined


// EXECUTION CONTEXT 

// Memory allocation
// x : undefined 
// y :   // tempororal dead zone - the zone bw declaration and initialiation
// z : 
// Code execution - Ek baar mein ek hi instruction execute hogi(single thread), in synchronized way   
// x : 10
// y : 20
// z : 30


// HOISTING 
// Wherever the declaration of variables and function declarations are done by the user, hoisting makes the declaration to the top of the code 
// All variables and function declaration comes to the top and then the code gets executed 

// Hoisting is not the actual working of the code, its just a concept, ki compiler kis tarike se code ko samajhta hoga 


greet(); // can be called before or after function declaration

function greet(){
    console.log("Hello greet");
};

let meet = function(){
    console.log("Hello meet");
};

meet(); // cannot be called before function declaration, because function is declared using let and which means the function cannot be accessed before initialization

leet(); // Gives error- leet is not a function, because till now leet is undefined

var leet = function(){
    console.log("Hello leet");
}

leet();

// NOTE: Everytime a function is called there will be a creation of execution phase 