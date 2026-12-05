//  const food = ["pizza", "burger", "fries"];


// function placeOrder(food){
    
//     console.log("Talking to Dominos...");
//     const pr = new Promise(function(resolve, reject){

//         setTimeout(() => {
//             console.log(`you have ordered : ${food}.`);
//             const food_available = true;

//             if(food_available){    
//                 console.log("Preparation started.\n");

//                 const order = {items: food, orderID: 12312, restaurant: "Dominos", location: "KP III", add: "RBH BlockC"};
//                 resolve(order);
//             }
//             else{
//                 reject("Items out of stock.")
//             }
//         },2000);

//     })

//     return pr;
// }

// function preparingOrder(order){

//     console.log(`Order getting prepared...`);

//     const pr = new Promise(function(resolve){
//         setTimeout(() => {
//             console.log(`Order prepared successfully.\n`);
//             const foodDetails = {token: 12, restaurant: order.restaurant, location: order.location, address: order.add}
//             resolve(foodDetails);
//         }, 2000)
//     })
//     return pr
// }

// function pickupOrder(foodDetails){
//     console.log("Reaching restaurant for pickup...");

//     const pr = new Promise(function(resolve, reject){
//         setTimeout(() => {
//         console.log("The order picked up by Delivery boy.\n");
//         const droplocation= {locality: foodDetails.location, address: foodDetails.address};
//         resolve(droplocation);
    
//         }, 3000);
//     })
// }

// function deliverOrder(droplocation){
//     console.log("Deliver boy on the way...");

//     // setTimeout(() => {
//     //     console.log(`Deliver to ${droplocation.address}`);
//     // }, 2000);
//     setTimeout(() => {
//         console.log("Order delivered successfully.\n");
//     }, 5000);
// }

// // placeOrder(food)
// // .then(order => preparingOrder(order))
// // .then(foodDetails => pickupOrder(foodDetails))
// // .then(droplocation => deliverOrder(droplocation))
// // .catch(error => console.log(error));


// const order = await placeOrder(food);
// const foodDetails = await preparingOrder(order);
// const droplocation = await pickupOrder(foodDetails);
// deliverOrder(droplocation);


function test1(){
const p1 = new Promise((resolve) => {
    setTimeout(() => {
        resolve("Hello Everyone");
    }, 1000)
})
    return p1;
}


function test2(){
    const p2 = new Promise((resolve) => {
        setTimeout(() => {
            resolve("Hello Everyone");
        }, 1000)
    })
}

const p2 = new Promise((resolve) => {
    setTimeout(() => {
        resolve("Hello Everyone");
    }, 1000)
})

// console.log(p1);
// p1.then((response) => console.log('hello', response));

async function greet(){

    const data = await test1(); 
    console.log(data);

    const data2 = await p2;
    console.log(1,data2);

    // const data3 = await test2();
    // console.log(2, data2);

}

greet();