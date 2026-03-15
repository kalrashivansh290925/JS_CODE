// let obj = {}
// console.log(obj);

// obj.name = "Akash";
// obj.age = 20;
// //key value Writable, enumerable, Configurable
// console.log(Object.getOwnPropertyDescriptor(obj,'name'));
// // writable : true, value can be chanaged
// // Writable : sopecifies if the value can be changed or not
// obj.name = "Mohit";
// console.log(obj.name);

// //configurable = true, specifies if the ppties writable and enumrable  can be changed or not.
// // configurable = true, can be changed!!

// let obj = {}

// Object.defineProperty(obj, 'name', {
//     value: "Shivansh",
//     writable: false,
//     enumerable: true,
//     configurable: true,
// });
// obj.name = "Mohit"
// console.log(obj);
// console.log(Object.getOwnPropertyDescriptor(obj,'name'));
// Object.defineProperty(obj, 'name',{
//     writable: true
// });
// obj.name = "Mohit";
// console.log(obj);
// console.log(Object.getOwnPropertyDescriptor(obj,'name'));

// const obj1 = {
//     name : "Shivansh",
//     age : 23,
//     acc_no : 12345
// };

const customer = {
    name : "Shivansh",
    age : 23,
    acc_no : 12345,
    balance : 420
};

// By default enumerable is always true
Object.defineProperty(customer, "name", {
    enumerable: false,
})
// Jis bhi key ka enumerable true hoga, unn sbka access hoga ya vohui print honge
// Inherit hoke bhi jo keys aayengi unka ka bhi enumerable true hoga jab hi print hogi 
for(let key in customer)
    console.log(key); // name key not get printed

let customer2 = Object.create(customer);
customer2.city = "Haridwar";
customer2.place = "Delhi";
console.log(customer2);

for(let key in customer2)
    console.log(key, customer2[key]);// name enumerable : false, therefore no access
    
console.log(customer2.name); // name is still a property but not gets accessed by its own
// Similarly when an object is made it inherits its properties from Object.prototype and those properties not gets printed because their enumerable is false

console.log(Object.getOwnPropertyDescriptor(Object.prototype, 'toString'));
console.log(Object.getOwnPropertyDescriptor(customer, 'toString')); // undefined 
console.log(Object.getOwnPropertyDescriptor(customer,'name'));
console.log(Object.getOwnPropertyDescriptor(customer2,'name')); // undefined

for(let key in customer)
    console.log(key);

Object.defineProperty(Object.prototype, 'toString',{
    enumerable: true,
})

for(let key in Object.prototype)
    console.log(key, "\n");

Object.defineProperties(Object.prototype, {
    toString: {
        enumerable: true
    },
    valueOf: {
        enumerable: true
    }
});

for (let key in {}) {
    console.log(key);
}