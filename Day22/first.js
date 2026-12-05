const quotes = [
"Your time is limited, so don’t waste it living someone else’s life. — Steve Jobs",
"The only way to do great work is to love what you do. — Steve Jobs",
"Success usually comes to those who are too busy to be looking for it. — Henry David Thoreau",
"Don’t watch the clock; do what it does. Keep going. — Sam Levenson",
"The future belongs to those who believe in the beauty of their dreams. — Eleanor Roosevelt",
"It always seems impossible until it’s done. — Nelson Mandela",
"Believe you can and you're halfway there. — Theodore Roosevelt",
"Do something today that your future self will thank you for. — Sean Patrick Flanery",
"Hard work beats talent when talent doesn’t work hard. — Tim Notke",
"The secret of getting ahead is getting started. — Mark Twain",
"Dream big and dare to fail. — Norman Vaughan",
"Action is the foundational key to all success. — Pablo Picasso",
"Opportunities don't happen, you create them. — Chris Grosser",
"Success is not final, failure is not fatal: it is the courage to continue that counts. — Winston Churchill",
"Don’t limit your challenges. Challenge your limits. — Jerry Dunn",
"The best way to predict the future is to create it. — Peter Drucker",
"Push yourself, because no one else is going to do it for you.",
"Great things never come from comfort zones.",
"Work hard in silence, let your success make the noise.",
"Stay hungry, stay foolish. — Steve Jobs"
];

const button = document.querySelector('button');

button.addEventListener('click', (event)=> {
    // console.log(event);   // Mouse even
    // console.log(event.type);
    console.log(event.clientX, event.clientY)
    const text = document.getElementById('quote');

    const index = Math.floor(Math.random()*quotes.length)
    text.textContent = quotes[index];
})

// Keyboard event

// document.addEventListener('keydown', (event)=>{
//     if(event.key == "Enter"){
//     console.log(event.key)
//     const text = document.getElementById('quote');

//     const index = Math.floor(Math.random()*quotes.length)
//     text.textContent = quotes[index];
//     }
//     console.log(event.target);
// })
