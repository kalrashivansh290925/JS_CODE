// // call back hell

// function placeorder(){
//     return new Promise((resolve) => {
//         console.log("Talking to Dominos");
//         const prompt = require("prompt-sync")();
//         let order = prompt("Enter your order:");
//         console.log(`You ordered ${order}`);

//         setTimeout(() => {
//             resolve(order);
//             console.log("Order placed successfully.");
//         }, 2000)
//     })
// }

// async function preparation(order){
//     name = await placeorder();
//     console.log("Order preparation started...")

//     setTimeout(() => {
//         console.log(`${name} prepared`);
//     },5000);
// }
// // setTimeout();
// // placeorder();
// preparation();



// JS is a single threaded synchronous language 


console.log("10");

const timer = Date.now();
while(Date.now() - timer < 2000){
    // wait for two seconds 
};
console.log(timer, Date.now());

// fact - setTimeout is not a part of JS 