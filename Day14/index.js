let obj = {
    name : "Kalra",
    age : 20,
    gender : "Male",
    city : "Kiratpur"
}
// console.log(obj);

// for-in loop
for(let key in obj)
{
    console.log(key, obj[key]);
}

// // Object.key(obj)
// console.log(Object.keys(obj)); // Returns array
 
// let obj2 = Object.create(obj); // Prototype is made 
// obj2.money = 420;
// obj2.id = "Shivansh";
// console.log(obj2, obj2.name);
// console.log(Object.keys(obj2)); // Only shows its own properties

// for(let key in obj2){ // Have access to the inherited(prototype) ppties too
//     console.log(key);
// }


// Point to be noted-
// for(let key in obj2) statement prints the keys including the inherited keys too and normally printing the object doen't
// Then the `obj` is also inheriting ppties from Object.prototype and when we use statement for(let key in obj), Why don't the keys(ppties) gets printed?
