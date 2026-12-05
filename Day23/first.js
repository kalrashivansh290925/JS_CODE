const red = document.getElementById('red');
const blue = document.getElementById('blue');
const green = document.getElementById('green');
const orange = document.getElementById('orange');
const purple = document.getElementById('purple');
const body= document.body;
// document.querySelector('body');

// red.addEventListener('click', ()=> {

//     body.style.backgroundColor = "red";
// });
// blue.addEventListener('click', ()=> {

//     body.style.backgroundColor = "blue";
// });
// green.addEventListener('click', ()=> {

//     body.style.backgroundColor = "green";
// });
// orange.addEventListener('click', ()=> {

//     body.style.backgroundColor = "orange";
// });
// purple.addEventListener('click', ()=> {

//     body.style.backgroundColor = "purple";
// });


const buttons = document.querySelectorAll('button');
// const body = document.body;
buttons.forEach((button)=>{
    
    button.addEventListener('click', ()=>{

        body.style.backgroundColor = button.id;
    })
}); 

// Event bubbling and Event-capturing\
// addEventListener(first_event, useCallback, capture); // capture is boolean function, true or false value, true for capture, false for bubbling(by default);


// Khud se sawal phucho kya kyun ho raha hai.... Abhi, baad mein time nhi milta 