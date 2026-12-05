// Wihtout using await 

function placeOrder(callback){
    console.log("Talking to Dominos...");

    setTimeout(() => {
        console.log("Order preparation started.\n");
        callback(pickupOrder);

    }, 2000);
}

function preparingOrder(callback){
    console.log("Order getting prepared...");

    setTimeout(() => {
        console.log("Order prepared.\n");
        callback(deliverOrder);
    
    }, 2000);
}

function pickupOrder(callback){
    console.log("Reaching restaurant for pickup...");

    setTimeout(() => {
        console.log("The order picked up by Delivery boy.\n");
        callback();
    
    }, 3000);
}

function deliverOrder(){
    console.log("Deliver boy on the way...");

    setTimeout(() => {
        console.log("Order delivered successfully.\n");
    }, 5000);
}

// placeOrder(preparingOrder);


// Call back hell
placeOrder(() => {
    preparingOrder(() => {
        pickupOrder(() => {
            deliverOrder();
        })
    })
});
// pickupOrder();