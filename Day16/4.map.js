// // key value pair: key should be unique 

// Map initialization

// const map1 = new Map();
// map1.set(3, 90);
// map1.set("Rohit", 45);
// map1.set("20", "Mohan");
// map1.set("Rohit", 40); // uniques key only, value updates if the key is made again
// map1.set(78, "Mohan");
// map1.delete("20");
// console.log(map1);
// console.log(typeof map1);

// console.log(map1.has("Mohan")) // Boolean, checks the presence of key 
// console.log([...map1.values()].includes("Mohan")); // Boolean, checks the presence of value

// second way of map initialization

const map1 = new Map([[4, "Kalra"], ["Mohan", "Rohan"], [45, 556]]);

// console.log(map1);
// for of loop

// for printing the array
for(let value of map1)
    console.log(value);

// for only the value part or the key part
for(let [key, value] of map1){
    console.log(key, value);
    console.log(value);
};

console.log(map1[4]); // no access like this

// Object : can include datatypes string, number, symbol as string 
// Map : can include any datatype as keys;


// HOMEWORK: 1. Apply forEach() on map, 2. Map vs Object difference
// Next: Javascript code kaise run hota hai 