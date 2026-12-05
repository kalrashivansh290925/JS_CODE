const button = document.querySelector('button');
button.addEventListener('click', () => {
    // Read the data and give the output
    const A = document.getElementById("first");
    const B = document.getElementById("second"); // It carries data in string so we need to convert it into number
    
    const num1 = Number(A.value);
    const num2 = Number(B.value);

    if(isNaN(num1)||isNaN(num2))
        return "INVALID INPUT";

    // Display the o/p
    const result = num1+num2;
    const op = document.getElementById('result');
    op.textContent = `SUM: ${result}`;
});


// BMI CALCULATOR // Homework