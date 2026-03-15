// const arr = [2,35,5,8,6,"shivansh", true, 8];
// console.log(arr);
// console.log(arr[1]);
// console.log(arr[0,1,5]); // Takes last one as the target for operation
// console.log(arr[-2]); // Undefined 
// console.log(arr.length);
// console.log(arr.at(3));
// // // Advantage using at- It can take negative index also
// console.log(arr.at(-2));
// const newarr = arr;
// console.log(newarr);
// console.log(newarr == arr);
// // structureClone clones the array with a different copy which is not == the old array..
// newarr1 = structuredClone(arr);
// console.log(newarr1 == arr);

// // Add elements to the array
// arr.push(30); 
// console.log(arr);

// // Deletes element from last
// arr.pop();
// console.log(arr);

// // unshift - add element to start
// arr.unshift(10);
// console.log(arr);

// // shift - delete element from start
// arr.shift();
// console.log(arr);

// // delete operation
// delete arr[0];
// console.log(arr);

// arr[0]="kalra";
// console.log(arr);
// console.log(arr.indexOf(35));
// console.log(arr.lastIndexOf(8))
// console.log(arr.includes(35));
// console.log(arr);
// // slice 
// console.log(arr.slice(0,3))
// // slice(start, end-1) //no touch og array

// // splice
// console.log(arr.splice(0,3))
// console.log(arr)
// // splice(start, number of values in seq.) //Cuts the portion from the og array
// newsplice=arr.splice(-2,3) // Can take negative index 
// console.log(newsplice);
// console.log(arr) ;

// // splice(starting_index, total_element_delete, add values jitni chaho)
// arr.splice(2,3,"kalra", 22, 56, 78, "money");
// console.log(arr)
// arr.splice(2,0,7855); // Only addition no deletion
// console.log(arr);
// // console.log(typeof arr)
// // console.log(typeof arr.toString())
// console.log(arr.join(", "))

// CONCATENATION
let arr1 = [2, 35, 6, 11];
let arr2 = [5, 12, 19, 20];
let arr4 = [23, 5656]
let arr3 = arr1.concat(arr2,arr4,arr4);
console.log(arr3);
console.log(arr3.length)
arr1.push(arr2);
console.log(arr1);

arr4.push(arr2)
arr1.push(arr4);
console.log(arr1);

// 2D ARRAY - 
// let arr1=[1,2,3,4,5,6,7,8,9];
// let arr2=[[1,2,3],[4,5,6],[7,8,9]];
// let arr3= [[[1,2,3],[4,5,6],7,8,9],5];
// let newarr= arr3.flat(Infinity);
// console.log(arr2[2][0]);
// console.log(arr2);
// console.log(arr3[0][1][2]);
// console.log(newarr)

// let abc = [2,1,2,8];
// console.log(Array.isArray(abc));

// let ac = new Array(2);
// console.log(ac.length)