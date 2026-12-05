let user1 = {
    name: "Shivansh",
    age: 20,
} 

let user2 = {
    amount: 20,
    money: 50
}
const arr = [10,20];
user2.__proto__ = user1;
console.log(user2.name);
console.log(user2.amount);
console.log(user1.name, user2.amount, user2.age);
console.log(Array.prototype);
console.log(user2.__proto__);
console.log(user1.__proto__)