// How to create object
// const obj = {
//     name : "Shivansh", // name here is a variable which is stored as a string in backend.
//     account_balance : 420,
//     "gender" : "Male", 
//     "father name" : "Ak",
//     0 : 100, // number as key is also stored as string in the backend
//     1:200,
//     undefined:30,
//     null:"mohan"
// }
// let arr = ["Shivansh", 420, "Male"];
// console.log(obj);
// console.log(arr)
// console.log(typeof obj.account_balance)
// console.log(obj["name", "account_balance"]/* shows that is access one at a time*/, obj.account_balance, obj["father name"]);
// console.log(obj["0","1"], obj['0'], obj[1]);
// console.log(obj.name.length)
// arr.push(obj)
// console.log(arr)

// console.log(arr[2], obj[1]);

// Note that internal implementation of array is same as object 
/*
const arr = {
    0: "Shivansh", // name here is a variable which is stored as a string in backend.
    1: 420,
    2: "Male",
    length:3,
}
*/

// console.log(obj.undefined);
// console.log(obj.null);


// const person = new Object();
// // property add
// person.name = "Shivansh";
// person.age = 19;
// person.gender = "male";
// // delete 
// delete person.age;
// // modify or update
// person.name = "Mohit"
// console.log(person)


// // third method

class People{
    constructor(na, ag, gen){
        this.name = na;
        this.age= ag;
        this.gender = gen;
    }
} 
// "this" here is a keyword.

let per1 = new People("Shivansh", 20, "Male");
let per2 = new People("Mohit", 30, "Female");
let per3 = new People("Mohan");
console.log(per1, per2, per3);


// let obj = {
//     name: "Shivansh", 
//     age: 20,
//     acc_bal: 402,
//     gender: "Male"
// };

// console.log(Object.keys(obj));
// console.log(Object.values(obj));

// // key; value
// const arr2 = Object.entries(obj);
// console.log(arr2);


// // assign use case 
// let obj1 = {a:1, b:2};
// let obj2 = {c:3, d:4};
// // after using assign
// /*
// obj3 = {
//     a:1,
//     b:2,
//     c:3,
//     d:4
// }
// */
// // Object.assign(target, source1, source2)
// const obj3 = Object.assign({}, obj1, obj2); // Empty object given bcz 1st obj is the target object and the changes are implemented on the target also. 

// obj3.a = 10;
// console.log(obj3, obj1 );
// console.log(obj1.a)


// // spread operator
// const obj5 = {...obj1, ...obj2, ...obj3};
// console.log(obj5)