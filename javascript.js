let num1 = 0;
let num2 = 0;
let curDisplay = '';
let operator = '';

// Math Functions

function add(a, b) {
    return a + b;
}

function subtract(a, b){
    return a - b;
}

function multiply(a, b){
    return a * b;
}

function divide(a, b){
    return a / b;
}

function operate(){
    switch (operator) {
        case '+':
            return add(num1, num2);
            break;
        case '-':
            return subtract(num1, num2);
            break;
        case '*':
            return multiply(num1, num2);
            break;
        case '/':
            return divide(num1, num2);
            break;
        default:
            break;
    }
}

// Calculator Functions

const display = document.querySelector(".display");

function updateDisplay(newNum) {
    display.textContent = display.textContent + newNum;
    curDisplay = display.textContent;
}

function clearDisplay(){
    display.textContent = "";
    curDisplay = "";
}

function replaceDisplay(newDisplay){
    display.textContent = newDisplay;
    curDisplay = newDisplay;
}

function chooseOperator(op) {
    operator = op;
    num1 = Number(curDisplay);
    clearDisplay();
}

function sum() {
    num2 = Number(curDisplay);
    let res = operate();
    replaceDisplay(res);
}

// Buttons

function setUpButtons(){
    const numbers = document.querySelector(".numbers");
    console.log(numbers.children);

    for (const number of numbers.children) {
        number.addEventListener("click", () => updateDisplay(number.textContent));
    };

    const clearbtn = document.querySelector(".clearbtn");
    clearbtn.addEventListener("click", clearDisplay);

    const operators = document.querySelector(".operators");
    for (const operator of operators.children) {
        operator.addEventListener("click", () => chooseOperator(operator.textContent));
    }

    const sumbtn = document.querySelector(".sum");
    sumbtn.addEventListener("click", sum);
}

setUpButtons();
