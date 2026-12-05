 const food = ["pizza", "burger", "fries"];


// function placeOrder(food, callback){
    
//     console.log("Talking to Dominos...");

    
// }

// function preparingOrder(order, callback){

//     console.log(`Order getting prepared...`);

//     setTimeout(() => {
//         console.log(`Order prepared successfully.\n`);
//         const foodDetails = {token: 12, restaurant: order.restaurant, location: order.location, address: order.add}
//         callback(foodDetails);
//     }, 2000)
// }

// function pickupOrder(foodDetails, callback){
//     console.log("Reaching restaurant for pickup...");

//     setTimeout(() => {
//         console.log("The order picked up by Delivery boy.\n");
//         const droplocation= {locality: foodDetails.location, address: foodDetails.address};
//         callback(droplocation);
    
//     }, 3000);
// }

// function deliverOrder(droplocation){
//     console.log("Deliver boy on the way...");

//     setTimeout(() => {
//         console.log(`Delivery to ${droplocation.address}`);
//     }, 2000);
//     setTimeout(() => {
//         console.log("Order delivered successfully.\n");
//     }, 5000);
// }



// creating promise

function placeOrder(food){
    
    console.log("Talking to Dominos...");
    const pr = new Promise(function(resolve, reject){

        setTimeout(() => {
            console.log(`you have ordered : ${food}.`);
            const food_available = true;

            if(food_available){    
                console.log("Preparation started.\n");

                const order = {items: food, orderID: 12312, restaurant: "Dominos", location: "KP III", add: "RBH BlockC"};
                resolve(order);
            }
            else{
                reject("Items out of stock.")
            }
        },2000);

    })

    return pr;
}

function preparingOrder(order){

    console.log(`Order getting prepared...`);

    const pr = new Promise(function(resolve){
        setTimeout(() => {
            console.log(`Order prepared successfully.\n`);
            const foodDetails = {token: 12, restaurant: order.restaurant, location: order.location, address: order.add}
            resolve(foodDetails);
        }, 2000)
    })
    return pr
}

function pickupOrder(foodDetails){
    console.log("Reaching restaurant for pickup...");

    const pr = new Promise(function(resolve, reject){
        setTimeout(() => {
        console.log("The order picked up by Delivery boy.\n");
        const droplocation= {locality: foodDetails.location, address: foodDetails.address};
        resolve(droplocation);
    
        }, 3000);
    })
}

function deliverOrder(droplocation){
    console.log("Deliver boy on the way...");

    // setTimeout(() => {
    //     console.log(`Deliver to ${droplocation.address}`);
    // }, 2000);
    setTimeout(() => {
        console.log("Order delivered successfully.\n");
    }, 5000);
}

placeOrder(food)
.then(order => preparingOrder(order))
.then(foodDetails => pickupOrder(foodDetails))
.then(droplocation => deliverOrder(droplocation))
.catch(error => console.log(error));