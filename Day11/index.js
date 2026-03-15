//  let obj1 = {
//     a:1,
//     b:2
// }

// let obj2 = obj1;
// // Shallow copy - Reference point is same 
// obj2.a= 10;
// console.log(obj1, obj2);
// // Deep copy - Totally different copy 
// let obj3 = structuredClone(obj1);
// obj3.a = 20;
// console.log(obj1, obj3);

// Nested object
// const user = {
//     name: "Shivansh",
//     balance: 420,
//     address: {
//         pin : 246731,
//         city : "Kiratpur"
//     }
// }

// // Object.assign({}, user) makes deep copy of balance.
// const user2 = Object.assign({}, user); // The nested object is made under a shallow copy while the main ones create a deep copy on using assign
// console.log(user2);
// user2.address.pin = 123456;
// user2.balance = 0;
// console.log(user.address);
// console.log(user, user2);

// // Object.assign(user) makes shallow copy of balance.
// const user2 = Object.assign(user); // The nested object is made under a shallow copy while the main ones create a deep copy on using assign
// console.log(user2);
// user2.address.pin = 123456;
// user2.balance = 0;
// console.log(user.address);
// console.log(user, user2);

// // Destructuring of an object
// let obj = {
//     name : "Shivansh",
//     money :122,
//     balance : 39,
//     age : 20,
//     aadhaar: 1234
// };

// const {name, balance, age} = obj;
// const {name:fullname, balance:amount, age: umr} = obj;
// console.log(fullname, balance, age);
// console.log(obj)
// console.log(fullname, amount, umr);
// const {name, age, ...obj1} = obj;
// console.log(name, age);
// const {money, aadhaar} = obj1;
// console.log(money, aadhaar)

// // Destructuring of array 
// const arr = [1, 2, 3, 4, 5];
// const [first, second, third, , fifth ] = arr;
// console.log(first, second, fifth);
// const [first, second, ...third] = arr;
// console.log(third);
// console.log(first, second);

// let obj = {
//     name : "Shivansh",

//     age : 20,
//     arr: [90, 40, 60, 80],
//     address : {
//         pin: { 
//             ktp : 246731,
//             bjn :246701
//         },
//         city : "Kiratpur"
//     }
// };

// const {name} = obj;
// console.log(name);
// const {address: {pin: {ktp, bjn}, city}} = obj;
// const {arr:[first]} = obj;
// console.log(first);
// console.log(ktp, city);

// Calling a function 
// let user = {
//     name : "Shivansh",
//     amount : 420,
//     cheat : function(){
//     console.log("Hello Coder Army");
//     },
//     meet: function(){
//         return 20;
//     }
// }
// console.log(user.cheat()); // Returned undefined.
// x= user.meet()
// console.log(x); // Returned a defined value, since return used.

// Very inportant thing for interview.
// const arr= [10,20,30];
// console.log(arr.__proto__)

let obj = {
    name : "Shivansh",
    amount : 420,
    greet : function(){
        return 10;
    }
}

console.log(obj.amount.toString());
console.log(obj.toString());
// array is an object
arr.push(10)