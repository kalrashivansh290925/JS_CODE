// let obj1 = {
//     name: "Shivansh",
//     age: 20,
// };
// console.log(obj1.name); 

// Hashing technique - talks about saving key-value pair in such a way they can be easily accessed
// obj1 functions i.e. name and age are not stored combinedly in the heap, it will create problem while accessing and manipulating the values.

// Watch hashing in data structure youtube video
// Check how data is stored in V8 engine


// // Function
// function greet(){
//     console.log(`Hello coder army`);
//     console.log("I am good");
//     console.log('How are you doing');
//     return 20
// }

// console.log(greet());
// greet(); // Function calling

// // Add Program

// // parameter 
// function sum(num1, num2){
//     console.log(num1 + num2)
// };

// // function call: argument
// sum(3,4);
// sum(110,15)

// // Multiply program
// function multiply(num1, num2){
//     return num1*num2;
// }
// console.log(multiply(2,5)); 

// const fun = function(){
//     console.log("Hello");
//     console.log('Shivansh Kalra');
//     return "Money";
//     console.log("Bye");
// }
// fun(); // fun is the reference which is getting to be stored in the stack, whereas the data inside is stored in the heap.
// console.log(fun())

// Arrow function
// BEFORE const fun = function(){a:1 etc}

// const fun = ()=>{
//     console.log("Coder");
// }
// fun();

//syntax - const var_name = (a, b, parameters) => a+b //What to return ;

// const cube = number=> number*number*number;
// console.log(cube(4));

// const sum = (num1, num2) => num1 + num2;
// console.log(sum(19,29));


// const sum = function(...number){ //Rest operator used 
//     //Sum can be calculated by using for loop
//     console.log(number)
// }

// let arr = [1,2,3,4,5];
// let arr2 = [...arr];
// console.log(arr, arr2);


let obj = {
    name : "Shivansh",
    age : 20,
    amount : 420
}

function fun(obj){
    console.log(obj.name, obj.amount)
    p=Boolean(0);
    return(20,"shiva",[1,3,3,4],{a:12, b:34}, Number(p)); // Note that return statement can return any dtype but we can not return multiple values, on using commas, the target is the last one only
}
// When you return an object/array, JavaScript returns a reference to that object, not a completely new copy.
// return() stops the function. And hence only one return statement can be use in a function.
function fun1({age, amount}){
    console.log(age, amount);
    
}
fun1(obj)
fun(obj);

function love(obj){
    obj.name = "Rohit";
    console.log(obj.name, obj.amount);
}
love(obj);
console.log(obj);
// Can be seen that here the function is called by reference. Since on changing the name after calling the function, name also changes in the original obj.

// Note that to change prototype of any object try not to use obj.__proto__ command rather use obj2 = Object.create(obj1);