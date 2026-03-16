DOM- (Document Object Model) is a wqay to represent a web page so that programs (like JS) can interact with it.

* A browser takes your HTML document and turns it into DOM.

HTML page -> DOM -> Object -> JS manipulation

DOM:

Window -> document(jiske andar html file rakhi gayi hai) -> HTML file -> Head and Body

// Now here everthing is object i.e. window, document...

Head -> Meta, Meta name, Title(DOM_CoderArmy)<- oisko text node kehte hai

Body -> div -> h1, h2, ul
H1 -> Hello coder army <- Text node, -> attribute id = first <-attribute node

 <!-- <h1 id = "first" class="header">Hello coder army</h1> --> in JS it is stored as 
const obj = {
    id: "first",
    class: "header",
    innerHTML: "Hello coder army",
    tag: "h1"
}
<!-- If we have to change something in the html code using js, we can directly use the below manipulation, the upper code is by default stored in js as an obj -->
obj.innerHTML= "Mai theek hun"; 

Note that, accessing class of html in js may as obj.class may confuse it with class in JS itself, so while accessing it we use keyword className as obj.className 

<!-- Accessing element -->

1. By ID - 
    Method: getElementById(id)
    Description: Retrives a single element with the specified id attribute

2. By class -
    Method: document.getElementByClassName(className)
    Description: Returns a live HTMLCollection of all elements with the specified class name.