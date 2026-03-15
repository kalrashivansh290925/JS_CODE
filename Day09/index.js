// const d = new Date(); // millisecond values 
// console.log(d);
// console.log(d.toDateString());
// console.log(d.toString());
// console.log(d.toString());
// console.log(d.toISOString());
// console.log(d);
// 1 second = 1000 millisecond 

// console.log(d.getDate());
// console.log(d.getDay());
// console.log(d.getMonth());
// console.log(d.getFullYear());
// console.log(d.getMilliseconds());
// console.log(d.getMinutes());
// console.log(d.getUTCMonth());
// console.log(d.getTime());
// const now = Date.now();
// console.log(now);

// Number : 0 based sgtart honge
// String : 1 based start honge 
// const d = new Date("2026-02-21T10:10:10"); // String based - (Jan - 1)
// console.log(d.toDateString());
// const date = new Date(2024,5,1, 5,50,20); // Number based - (Jan - 0)
// // YY,MM,DD,Hour,Min,Sec,Ms
// console.log(date.toString());


// Set date components 

// const d = new Date();
// d.setDate(20);
// d.setFullYear(2021);
// d.setMonth(5)
// d.setHours(10);
// d.setMinutes(1);
// d.setSeconds(Math.random())
// console.log(d);
// console.log(typeof d.toString());
// console.log( d.toLocaleString());

// const date1 = new Date();
// const date2 = new Date("2025-06-05");
// let num = date2 - date1;
// console.log(num);
// console.log(date1 - date2)


// NEXT OLYMPIC 2028 COUNTDOWN
// DAYS, HOUR, MIN, SEC
const date1 = new Date();
const date2 = new Date("2028-07-14T00:00:00");

const date = date2 - date1;
const days = Math.floor(date/(1000*60*60*24));
const hour = Math.floor((date/(1000*60*60))%24);
const min = Math.floor((date/(1000*60))%60);
const sec = Math.floor((date/1000)%60);

console.log(`Olympics Countdown time : Days: ${days}, Hours: ${hour}, Minutes: ${min}, Seconds: ${sec}`);
