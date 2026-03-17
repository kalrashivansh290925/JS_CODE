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

3. Accessing by CSS selector:
    i. Single Element:
        Method: document.querySelector(selector)
        Description: Returns the first element matching the specified CSS selector.

    ii. Multiple Element:
        Methood: document.querySelectorAll(selector)
        Description: Returns a static NodeList of all elements matching the specified CSS selector.

4. Accessing by tagname: 
    specifies tagnames like: div, h1, form etc.

5. Accessing Using Relationships 
    i. Parent Nodes:
    Method: element.parentNode or element.parentElement
    Description: Access the immediate parent of an element

    ii. Child Nodes:
    Method: element.childNodes (includes text nodes) or element.children (only element nodes)
    Description: Access all childnodes of an element

    iii. First and last child: 
    Method: element.firstChild, element.lastChild
     element.firstElementChild, element.lastElementChild

    iv. Sibling Nodes: 
    Methods: elements.nextSibling, element.previousSibling,
    Element Sibling:  element.nextSibling, element.previousElementSibling