// // call back function

// function names(fun){
//     console.log("Hello I am name \n", fun);
//     fun(45)
// };

// function greet(num){
//     console.log("I am call back function", num);

// };

// names(greet); // Ek function ke andar as an argument mein kisi aur function ka reference bhejna known as call back function
// names(greet()) // Error, since we only have to send the reference of the function not to call the functio


// names(function greet(num){
//     console.log("I am call back function", num);

// });

// names(baba = function(){ // const baba = .. is declaration, names() expects a value not any declaration
//     console.log("Hi there");
// });

// names(() => {
//     console.log("I am a call back function");
// });


// Real world used case

function fetchData(){
    // bahut sara backend code, application (call back function) - har 5 second mein backend se data leke front end pe dikhana 
    console.log("I am fetching data");

};

setInterval(fetchData, 5000/*ms*/); // setInterval is built-in function call, setInterval(fetchData //call back function, 500//ms interval)

