//Comparison operators 

// let a = 5;
// console.log(Number(a>2));

// let num = 10;
// let str = "10";
// console.log(num == str); // mark that on comparing the values the str changes to the number datatype but while comparing the datatypes themselves, they behaves what they are and gives false..
// console.log(typeof num==typeof str);
// // NOTE : When console.log(typeof num==str) given O/P is false bcz it takes it as (typeof num)==str i.e. "number"=="10"
// //Type conversion happened str converted to number 

// console.log(num===str); // No type conversion takes place 
// console.log(typeof str1);
// // null==undefined //true
// //null===undefined //false
// console.log(undefined==null); // True, since typeconversion takes place before comparing \ 
// console.log(undefined==0);
// console.log(undefined<0);
// console.log(undefined>0);
// console.log(undefined<=0);
// console.log(undefined>=0);
// console.log(undefined===0);
// console.log(NaN===NaN);
// console.log(NaN==NaN);
// console.log(NaN!=NaN); // True 

let str2 = 10;
let str3 = "Rohit";
console.log(String(str2));
let a=0
let b="123";
let c=NaN;
console.log(a==b==Boolean(c))
// This is solved LtoR i.e. a==b gives "false" and boolean(NaN) is "false" therefore false==false gives "true". 