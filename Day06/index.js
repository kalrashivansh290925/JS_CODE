// let num = 20;
// num = 10;
// console.log(num);

// const obj1 = {
//     id : 10,
//     class : 5
// }
// obj1.id=2;
// console.log(obj1)
// let obj2 = {
//     id : 20,
//     class : 5
// }

// obj1 = obj2; //Shows error 
// console.log(obj1);
// console.log(obj2);

//String in JavaScript 
// let str1 = "Hello";
// let str2 = 'I am good.'
// let str3 = `We are good.`
// console.log(str1, str2, str3);
// let price = 60;
// console.log(`Price of the tomato is ${price}, get it asap`);
// console.log("Price of the tomato is", price ," bring it asap");

// // String concatenation
// let s1= "Hello"
// let s2 = " Coder Shivansh"
// let s3 = s1+s2;
// console.log(s3.length);
// console.log(s3)
// // To print "Hello Shivansh" in the screen
// console.log(`"Hello Shivansh"`);

// let message= "shivansh is a good boy. \nhe is also a bad boy";
// console.log(message);
// shivansh is a good boy. \nhe is also a bad boy, #Print \n also 
// escape character 
// console.log("shivansh is a good boy. \\nhe is also a bad boy");
// console.log(`Price of the tomato is \${price}, get it asap`);
// let special = "Kalra"
// console.log(special[2]);
// console.log(special.charAt(3));

// //to lower case
// // to upper case

// console.log(special.toLowerCase());
// console.log(special.length//Split()); gives error // Except length, all the other attributes work as function ()
// console.log(special);
// // OG string is still the same, Takes new string while changing to upper/lower case

// let hero = "Hello Brother";
// console.log(hero.indexOf("Brother"));
// console.log(special.includes("alra"))
// console.log(hero.lastIndexOf("Brother")) // Feels like, lastIndexOf is not giving the correct o/p.
// console.log(hero.indexOf("llo"));
// let newstr = "Hellodon";
// console.log(newstr.slice(0,6));
// console.log(newstr.slice(-6,5));
// console.log(newstr.slice(-2,4));
// Gives nothing since starting index and the ending index have no bits in b/w
// Slice can take negative index also;
// console.log(newstr.substring(0,3));

// let str_rep ="Hello ji kaise ho";
// console.log(str_rep.replace("ji","aap")) //Replace 

// let str5 = "Money Honey Sunny Hello";
// console.log(str5.split(" ")); // Used to split the string from where the specified character is there in the string.

// let str6 = "Hey how are you doing ?" //Stores memory in stack
// console.log(typeof str6);
// console.log(str6.length);
// console.log(str6.trim().length);

// //New way to create string 
// let lateststring = new String("hello Coder"); // Stores memory in heap as type OBJECT
// console.log (lateststring);
// console.log(typeof lateststring);