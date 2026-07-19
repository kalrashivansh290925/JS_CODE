// <li>TS</li>

// // Created an element *****************
// function attach(content, content20){
//     const element = document.createElement('li');
//     element.innerHTML = content;

//     const element2 = document.createElement('li');
//     element2.innerHTML = content2

//     const parent = document.getElementById("root");
//     // parent.appendChild(element, element2); // EK baar mein ek ko attach kara sakte ho 
//     parent.append(element, element2) // More than one element can be attached 
// };
// attach("React", "ihtiytc");
// attach("TS");
// attach("Node");



// Attach a text node ******************
// const element = document.createTextNode("Hello Coder Army");

// const parent = document.getElementById("root");
// parent.append(element);


// Create an attribute("id"); ******************
// element.value = "first";bute node. ex- id="" 

// First list
// const element= document.createAttribute("id");
// element.value = "kkkkk";

// const li1 = document.querySelector('li');
// li1.setAttributeNode(element);
// console.log(li1)
// const first= document.getElementById("first");
// first.style.color="blue"; // Changes can be made to first list.

//Second list 
// const parent = document.getElementById("root");
// parent.children[1].setAttributeNode(element);
// const second = document.getElementById("second");
// second.style.color="red"


// Access attribute of an element************************

// const element = document.getElementById("root");
// console.log(element.getAttribute("class"), 
//     element.getAttribute("id"), element.getAttribute("style"));
// element.setAttribute("class", "SK");
// element.setAttribute("custom", "20");
// element.removeAttribute("custom");


// Add nodes to the DOM *******************

// access the parent 
// const parent = document.getElementById("root"); // array

// const elem = document.createElement('li');
// elem.innerHTML = "TS"; // data

// console.log(parent.prepend(elem)); // Sabse upar list mein element introduce kara 
// parent.append(elem) // Element at last 

// const li2 = parent.children[1];
// parent.insertBefore(elem, li2);


// // replaceChild() ****
// const newelem = document.createElement('li');
// newelem.innerHTML = "REACT";

// const li3 = parent.children[2];
// parent.replaceChild(newelem, li3);



// using innerHTML *******
// const parent = document.getElementById("root");
// // parent.innerHTML += "<li>TS</li>";

// // beforebegin, afterbegin, beforeend, afterend **************
// const element = document.createElement("div");
// element.innerHTML = "Hello Coder Army";

// const last = document.createElement("div");
// last.innerHTML = "Bye Coder Army";

// parent.insertAdjacentElement("beforebegin", element);
// parent.insertAdjacentElement("beforeend", last);


// removeChild() - Deleting node
// const elem = document.querySelector("li");
// elem.remove();

const parent = document.getElementById("root");
const node = document.getElementById("third");
parent.removeChild(node);