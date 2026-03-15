// // set: unique value

// syntax-   
// const set1 = new Set([10, 20, 30, 40, 10, 30]//expects array inside);


// const set1 = new Set([10, 20, 30, 40, 10, 30]);
// console.log(typeof set1); // Jahan new keyword dikh jaye, datatype is object always 
// console.log(set1);

// const set2 = new Set();
// set2.add(4);
// set2.add("Shivansh");
// set2.add("45");
// // set2.clear();
// set2.delete("45");
// console.log(set2.has(4));
// console.log(set2);

// console.log(set2.size);


// instagram id 
// const user_id = new Set(["kalra54", "anshhkalraa", "noah_22468", "its_karan_here"]);
// let new_user = "kalra54";
// console.log(user_id.has(new_user));
// if(user_id.has("kalra54"))
//     console.log("Try other username");


// let arr = [10,20,30,50,30,10];
// console.log(arr);
// // convert it into set, so that i can remove duplicate elements 
// const set2 = new Set(arr);
// console.log(set2);


// // set to array
// let set1 = new Set([10, 20, 30, 40, 50, 10]);
// console.log(set1)
// array = [...set1]; // using spread operator- ek ek karke set mein se sari values ko nikalega
// console.log(array);
// Note that when converting set to array, the repeted values are not repeted in the array and showing the property of set, gthis is because they have irst formed the set and then they are converted to array 


let set1 = new Set([10, 20, 30, 40, 50, 10]);
let set2 = new Set(["Kalra", 20, 55, "Aayush", 10]);

// let set3 = new Set([...set1, ...set2]/* expects array inside */);
// console.log(set3);
// // since spread opr reads the value of array one-by-one of set1 and then the values of the set2 
// // Note that the set2 have one value same as the set1, So, on combining both the sets they are treated as one and the value never repeats.

// // intersection of the set
// // filter: applied on array, syntax :  arr.filter()
// const result = [...set1].filter((num)=>set2.has(num));
// const result_set = new Set([...set1].filter((num)=>set2.has(num)));
// console.log(result);
// console.log(result_set);

// Iterate over set 
// for of : iteration, kyuki iske pass khud ka iterator hota hai, vohi iterate kar sakta hai object ke upar

// for(let value of set1){
//     console.log(value);
// }

set1.forEach(value => console.log(value));
