// Promises

const Promises = fetch("http://api.weatherapi.com/v1/current.json?key=b6aae88b01384b178b055522261207&q=London&aqi=no");

// console.log(Promises)

// Promises.then((response) => {
//     // const arch = response.json();

//     // arch.then((data) => {
//     //     console.log(data);
//     // })

//     return response.json();
// }).then((data) => {
//         console.log(data);
//     })


fetch("http://api.weatherapi.com/v1/current.json?key=b6aae88b01384b178b055522261207&q=London&aqi=no")
.then(response => response.json())
.then(data => console.log(data.current.temprature))
.catch(error => console.log(error));


// Obj itself is a promise object 

// promises States: pending, resolve, reject.