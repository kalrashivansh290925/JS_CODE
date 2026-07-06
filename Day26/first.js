const questionBank = [
  {
    question: "What does IPO stand for?",
    options: [
      "Initial Public Offering",
      "International Price Order",
      "Investment Portfolio Option",
      "Indian Public Organization"
    ],
    answer: "Initial Public Offering"
  },
  {
    question: "What is a share?",
    options: [
      "A loan to a company",
      "A unit of ownership in a company",
      "A company bond",
      "A type of mutual fund"
    ],
    answer: "A unit of ownership in a company"
  },
  {
    question: "Which market is used to buy newly issued shares?",
    options: [
      "Primary Market",
      "Secondary Market",
      "Commodity Market",
      "Forex Market"
    ],
    answer: "Primary Market"
  },
  {
    question: "Which market is used to buy and sell existing shares?",
    options: [
      "Primary Market",
      "Secondary Market",
      "Money Market",
      "Bond Market"
    ],
    answer: "Secondary Market"
  },
  {
    question: "What is a dividend?",
    options: [
      "A penalty charged by a broker",
      "A portion of company profits paid to shareholders",
      "The price of one share",
      "A government tax"
    ],
    answer: "A portion of company profits paid to shareholders"
  },
  {
    question: "What does NSE stand for?",
    options: [
      "National Stock Exchange",
      "New Stock Exchange",
      "National Securities Enterprise",
      "New Securities Exchange"
    ],
    answer: "National Stock Exchange"
  },
  {
    question: "What does BSE stand for?",
    options: [
      "Bombay Stock Exchange",
      "Business Stock Exchange",
      "Banking Securities Exchange",
      "Bharat Share Exchange"
    ],
    answer: "Bombay Stock Exchange"
  },
  {
    question: "Which document is required to invest in the Indian stock market?",
    options: [
      "Passport",
      "Driving License",
      "Demat Account",
      "Ration Card"
    ],
    answer: "Demat Account"
  },
  {
    question: "What is a bull market?",
    options: [
      "A market where prices generally rise",
      "A market where prices generally fall",
      "A market with no trading",
      "A government-controlled market"
    ],
    answer: "A market where prices generally rise"
  },
  {
    question: "What is a bear market?",
    options: [
      "A market where prices generally rise",
      "A market where prices generally fall",
      "A market with only new companies",
      "A market with no investors"
    ],
    answer: "A market where prices generally fall"
  },
  {
    question: "What is a stock broker?",
    options: [
      "A company owner",
      "A person or platform that helps buy and sell stocks",
      "A bank manager",
      "A tax officer"
    ],
    answer: "A person or platform that helps buy and sell stocks"
  },
  {
    question: "What is the purpose of a Demat account?",
    options: [
      "To store physical cash",
      "To hold shares electronically",
      "To pay taxes",
      "To receive salaries"
    ],
    answer: "To hold shares electronically"
  },
  {
    question: "What is the main goal of long-term investing?",
    options: [
      "Quick profits in one day",
      "Building wealth over time",
      "Avoiding all risks",
      "Trading every hour"
    ],
    answer: "Building wealth over time"
  },
  {
    question: "What does SIP stand for in investing?",
    options: [
      "Systematic Investment Plan",
      "Stock Investment Policy",
      "Savings Interest Plan",
      "Share Insurance Program"
    ],
    answer: "Systematic Investment Plan"
  },
  {
    question: "Which investment is generally considered less risky?",
    options: [
      "A diversified mutual fund",
      "Buying one unknown penny stock",
      "Trading with borrowed money",
      "Buying random stocks daily"
    ],
    answer: "A diversified mutual fund"
  },
  {
    question: "What is a portfolio?",
    options: [
      "A list of bank accounts",
      "A collection of investments",
      "A company's annual report",
      "A trading app"
    ],
    answer: "A collection of investments"
  },
  {
    question: "What does 'buy low, sell high' mean?",
    options: [
      "Buy expensive stocks",
      "Purchase at a lower price and sell at a higher price",
      "Sell before buying",
      "Only buy high-priced stocks"
    ],
    answer: "Purchase at a lower price and sell at a higher price"
  },
  {
    question: "What is market capitalization?",
    options: [
      "The total value of a company's outstanding shares",
      "The amount of tax paid by a company",
      "The company's yearly profit",
      "The price of one share"
    ],
    answer: "The total value of a company's outstanding shares"
  },
  {
    question: "What is the full form of P/E ratio?",
    options: [
      "Price to Earnings Ratio",
      "Profit to Equity Ratio",
      "Public Equity Ratio",
      "Price Estimation Ratio"
    ],
    answer: "Price to Earnings Ratio"
  },
  {
    question: "Why is diversification important?",
    options: [
      "It guarantees profits",
      "It helps reduce investment risk",
      "It increases taxes",
      "It avoids the need for a Demat account"
    ],
    answer: "It helps reduce investment risk"
  }
];

function RandomQuestion(){

//     // const answer = [];

//     const data = new Set();
//     // Use set for unique element or unique object

//     while(data.size != 5){

//         const index = Math.floor(Math.random()*20);
//         data.add(questionBank[index]);

//     }

//     // convert set into array
//     return [...data];
// }


// // Array ko randomly sort karenge aaj ---> Time complexity n(log n)

// questionBank.sort(() => Math.random() - 0.5);


// return questionBank.slice(0,5);



// Fischer method
    const arr = []
    let length = questionBank.length;

    for(let i = 0; i < 5; i++){

        const index = Math.floor(Math.random()*length);
        arr.push(questionBank[index]);


    // swap
    [questionBank[index], questionBank[length-1]] = [questionBank[length-1],questionBank[index]];
    length--;
    }    
    console.log(arr);

    return arr;
}



const form = document.querySelector(`form`);
const problem = RandomQuestion();

const og_answer = {};

problem.forEach((obj, index) => {

    const div_element = document.createElement("div");
    div_element.className = "question";

    // Store correct answer
    og_answer[`q${index + 1}`] = obj.answer;

    const para = document.createElement("p");
    para.textContent = `${index + 1}. ${obj.question}`;

    div_element.appendChild(para);

    obj.options.forEach((value) => {

        const label = document.createElement("label");

        const input = document.createElement("input");
        input.type = "radio";

        // Each question has a unique name
        input.name = `q${index + 1}`;

        input.value = value;

        label.appendChild(input);
        label.appendChild(document.createTextNode(value));

        div_element.appendChild(label);
        div_element.appendChild(document.createElement("br"));

    });

    form.appendChild(div_element);

});


const button = document.createElement("button");
button.type = "submit";
button.className = "submit-btn";
button.textContent = "Submit";

form.appendChild(button);


form.addEventListener("submit", (event) => {

    event.preventDefault();

    const data = new FormData(form);

    let result = 0;

    for (let [key, value] of data.entries()) {

        if (value === og_answer[key]) {
            result++;
        }

    }

    const out = document.getElementById("out");
    out.innerText = `${result} out of 5 is correct`;

    form.reset();

});