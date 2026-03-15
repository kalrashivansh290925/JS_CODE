let obj = {
    name: "Shivansh",
    age: 20,
    25:50
};

let curr = "name"

console.log(obj.hasOwnProperty("name"), obj.hasOwnProperty("Salary"), obj.hasOwnProperty(25));
// console.log(obj.hasOwnProperty(name)); // Gives error, 'cz it expects to have string as argument, valid datatypes in argument - String, Number (converted to string), Symbol
