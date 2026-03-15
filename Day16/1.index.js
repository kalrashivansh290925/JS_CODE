// Reduce
// const arr = [10, 20, 30, 40, 50];

// reduce(callbackfn, initialization)
// const result = arr.reduce((acc, curr)=>{ //acc: accumulator, curr: current

//     console.log(acc, curr);
//     acc = acc+curr;
//     return acc;
// }, 0 /*acc initial value*/);

// console.log(result);

// const output = arr.reduce((acc, curr, /*index, arr*/) => acc = acc+curr , 0);
// console.log(output);

// // STEPS - acc: 0, curr: 10 -> acc: 10, curr: 20 -> acc: 30, curr: 30 -> acc: 60, curr: 40 -> acc: 100, curr: 50 -> acc:150



// Real world use case

let arr = ["Orange", "Apple", "Banana", "Orange", "Apple", "Banana", "Orange", "Mango", "Grapes"];
// final result in the form of object, orange : 3, apple : 2, banana : 2, grapes : 1, mango: 1 

// const result = arr.reduce((acc, curr) =>{
//     if(acc.hasOwnProperty(curr))
//         acc[curr]++;
//     else
//         acc[curr]=1;

//     return acc;

// }, {}); // acc ke andar empty object, initially

// SHORT
const result = arr.reduce((acc, curr) => { 
    acc.hasOwnProperty(curr)? acc[curr]++ : acc[curr]=1;
    return acc;
}, {Banana:5});

console.log(result);

// STEPS -  1. acc: {}, curr: "Orange", acc.hasOwnProperty("Orange") = false, hence acc["Orange"] = 1
//          2. acc: {"Orange": 1}, curr: "Apple", acc.hasOwnProperty("Apple") = false, hence acc["Apple"] = 1
//          3. acc: {"Orange": 1, "Apple": 1}, curr: "Banana", acc.hasOwnProperty("Banana") = false, hence acc["Banana"] = 1
//          4. acc: {"Orange": 1, "Apple": 1, "Banana": 1}, curr: "Orange", acc.hasOwnProperty("Orange") = true, hence acc["Orange"]++
//          5. acc: {"Orange": 2, "Apple": 1, "Banana": 1}, curr: "Apple", acc.hasOwnProperty("Apple") = true, hence acc["Apple"]++
//          and so on...

