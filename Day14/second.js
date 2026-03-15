// for in loop : Isko array ke sath nahi lete 

const arr = [10,20,30];
arr[3]= 45;
arr.name = "Shivansh";
for(let key in arr){
    console.log(key);
}
// Array ki index string nahi ho sakti.
// VVIP question for interview 
// Jab yaha for in loop dekhta hai ki enumerable true hai to voh bina dekhe ki yeh index of array hai, key nahi, string bhi print kar dega
// for in loop is not used while making an array because it treats array as object since array also is in key : value pairs
// It don't realise that string can not be printed while indexing of array.

// Array ke saath basic loop lagana hai
for(let i=0; i<arr.push(); i++)
    console.log(i, arr[i])