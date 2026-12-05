// Call Back Hell

// callback function:
function fetchuser(callback){
    console.log("Fetching the user detail....");

    setTimeout(()=>{
        console.log("Data fetched successfully");
        const obj = {
            name : "Kalra",
            age : 20,
            city : "Bijnor"
        }

        // Data fetched from backend

        callback(obj);
    },1000);    
} 


function greet(obj){
    console.log(`Hello ${obj.name}`);
}

function meet(obj){
    console.log(`Is your are ${obj.age}, ${obj.name}?`);
}

// To use await, convert fetchuser into a promise
// fetchuser(greet);
fetchuser(meet);