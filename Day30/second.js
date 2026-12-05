const food = ["pizza", "burger", "fries"];


function placeOrder(food, callback){
    
    console.log("Talking to Dominos...");

    setTimeout(() => {
        console.log(`you have ordered : ${food}.`);
        console.log("Preparation started.\n");

        const order = {items: food, orderID: 12312, restaurant: "Dominos", location: "KP III", add: "RBH BlockC"};
        callback(order);
    },2000)
}

function preparingOrder(order, callback){

    console.log(`Order getting prepared...`);

    setTimeout(() => {
        console.log(`Order prepared successfully.\n`);
        const foodDetails = {token: 12, restaurant: order.restaurant, location: order.location, address: order.add}
        callback(foodDetails);
    }, 2000)
}

function pickupOrder(foodDetails, callback){
    console.log("Reaching restaurant for pickup...");

    setTimeout(() => {
        console.log("The order picked up by Delivery boy.\n");
        const droplocation= {locality: foodDetails.location, address: foodDetails.address};
        callback(droplocation);
    
    }, 3000);
}

function deliverOrder(droplocation){
    console.log("Deliver boy on the way...");

    setTimeout(() => {
        console.log(`Delivery to ${droplocation.address}`);
    }, 2000);
    setTimeout(() => {
        console.log("Order delivered successfully.\n");
    }, 5000);
}

placeOrder(food, (order) => {
    preparingOrder(order, (foodDetails) => {
        pickupOrder(foodDetails, (droplocation) => {
            deliverOrder(droplocation);
        })
    });
});