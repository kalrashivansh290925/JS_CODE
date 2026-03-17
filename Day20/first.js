// function timing(){
//     const timer = document.getElementById('root');
//     const now = new Date();
//     const IndianTime = now.toLocaleTimeString();
//     timer.innerHTML =IndianTime;
// }


// const timer = document.getElementById('root');
// timer.style.fontSize= "200px";
// timer.style.display= "flex";
// timer.style.justifyContent= "center";
// timer.style.alignItems= "center";
// // timer.style .background= "pink";
// timer.style.height= "100vh";

// setInterval(timing,1000);



// const id = document.querySelector(`#first`); // Queryselector can select id and class both, so #is used to specify that furst is id
// id.innerHTML= "MONEY";
// console.log(id);

// const class1 = document.querySelector('.header1');
// class1.style.backgroundColor= "pink";
// console.log(class1);

// // How to iterate over Node List

// const obj= querySelectorAll('.header1');

// // 1. 
// obj.forEach((val)=>{
//     console.log(val);
// })

// // 2.
// for(let val of obj)
// {
//     console.log(val);
// }

// // 3.
// for(i=0; i<obj.length; i++)
// {
//     obj[i].style.color = "red";
// }


// Convert NodeList into Array
// Array.from(obj); 




// // ****************************

// const obj = document.getElementsByTagName('h1'); // Ex- h1, h2, div, etc.
// console.log(obj);
// const list = document.getElementsByTagName("li");
// console.log(list);



// **************

// const list= document.querySelector("li");
// console.log(list.parentNode);
// console.log(list.parentElement);



// const par = document.querySelector('ul');
// console.log(par);
// console.log(par.childNodes); // Considers kahli space as text
// console.log(par.childNodes[0]);
// console.log(par.children);

// console.log(par.firstChild);
// console.log(par.firstElementChild);
// console.log(par.previousSibling);
// console.log(par.previousElementSibling);


// $$$$$$$$$$$$$$$$$$$$$
// Homework: Countdown timer for olympics


// To excess html element 
// document.getElementById('first').innerHTML 
// document.getElementById('first').textContent
//  document.getElementById('first').innerText

// All give same O/P - 'Hello coder army'
// then what is the diff

//  After changing the inner html statement- 'Hello coder <strong style="display: none"> army</strong>'
document.getElementById('first').innerText // 'Hello coder'
document.getElementById('first').textContent  // 'Hello coder army'
document.getElementById('first').innerHTML  // 'Hello coder <strong style="display: none"> army</strong>'