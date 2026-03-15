// // if - else
// let age = 30;

// if(age>=18)
// {
//     console.log("Eligible to vote");
// }
// else
// {
//     console.log("Not eligible to vote");
// }

// // if, else if, else  // Same syntax as C 
// let age = 47;

// if(age<=18){
//     console.log("KID");
// }
// else if(18<age && age<=45){
//     console.log("ADULT");
// }
// else {
//     console.log("OLD")
// }

// // Switch 

// let day = 2;
// switch(day){
//     case 1:
//         console.log("Monday");
//         break;

//     case 2:
//         console.log("TUESDAY");
//         break;
    
//     case 3:
//         console.log("WEDNESDAY");
//         break;

//     default:
//         console.log("Thursday");

// }


// Loop

// for(let i=0; i<=20; i++) //here let is used since if we use const value of i will not change
// {
//     console.log("Shivansh");
//     for(let i=0; i<=10; i++)
//     {
//         console.log("Kalra");
//     }
// }

// // Note C++ is fast than JS, this is because i is getting allocated a new memory everytime it is used, and there in c++ it's not

// for(const i=1; i<=4; i++){
//     for(let j=1; j<=i; j++){
//         console.log("*");
//     }
//     console.log("\n");
// }  


// SCOPE 
// Why dont we use var //first.js'


// While loop
// let i = 1;
// while(i<=6)
// {
//     console.log(9);
//     i++
// };

// // do-while loop
// let j = 7;
// do{
//     console.log(8);
//     j++;
// }
// while(j<9); 

// // Array
// let arr=[10,20,30];
// for(let i=0; i<arr.push(); i++) // arr.push() is used to add an element to the array, but it can also be used in places where length of array is req
// {
//     console.log(arr[i]);
// }
// console.log(arr.push(56)); // This statement returns new length of the array after pushing an element 
// console.log(arr);
// console.log(arr.length);


obj = {
    name: "Shivansh",
    age : 19,
    amount :428,
    city: 'Kiratpur'
}
const value = Object.values(obj);
const key = Object.keys(obj);
// console.log(key);

for(let i=0; i<key.length; i++){
    console.log(key[i], "=", obj[key[i]]);
    
}

// for-in loop, for-of loop
// Two lectures of JS left, then Dome.