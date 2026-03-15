//Primitive data type vs Non-Primitive data type
// Primitive data type : Immutable
// Non-Primitive data typa : Mutable 
let a = 5
let b = a;
b = 30;
console.log(b);
console.log(a);

// Object example  
let obj1 ={
    id:20,
    naming:"Shivansh",
}
let obj2 = obj1;
console.log(obj1)
console.log(obj2)

obj2.id = 30;
console.log(obj1)
console.log(obj2)