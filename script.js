const main_screen = document.querySelector('.main-screen');
const numbers = document.querySelectorAll('[data-number]');
const AC = document.querySelector('.ac');
const DE = document.querySelector('[data-delete]');
const prev_calculations = document.querySelector('.prev-calculations');
const dot = document.querySelector('[data-dot]');
const operators = document.querySelectorAll('[data-operator]');
const equal = document.querySelector('[data-equal]');

let firstNumber = "";
let operator = "";
let secondNumber = "";
let isCalculated = false;


// Calculation Function

function calculate(a, op, b) {

    a = Number(a);
    b = Number(b);

    switch (op) {

        case "+":
            return a + b;

        case "-":
            return a - b;

        case "X":
            return a * b;

        case "/":
            if (b === 0) return "Not defined";
            return a / b;

        case "%":
            if (b === 0) return "Not defined";
            return a % b;
    }

}


// AC Button

AC.addEventListener("click", () => {

    main_screen.innerText = "";
    prev_calculations.innerText = "";

    firstNumber = "";
    secondNumber = "";
    operator = "";

    isCalculated = false;

});


// Delete Button

DE.addEventListener("click", () => {

    if (isCalculated) {

        firstNumber = main_screen.innerText;
        secondNumber = "";
        operator = "";

        isCalculated = false;

        prev_calculations.innerText = "";
        return

    }

    if (operator !== "" && secondNumber === "") {

        operator = "";

        main_screen.innerText = firstNumber;
        prev_calculations.innerText = "";

    }

    else if (operator !== "") {

        secondNumber = secondNumber.slice(0, -1);
        main_screen.innerText = secondNumber;

    }

    else {

        firstNumber = firstNumber.slice(0, -1);
        main_screen.innerText = firstNumber;

    }

});


// Decimal Button

dot.addEventListener("click", () => {

    if (isCalculated) {

        main_screen.innerText = "";
        prev_calculations.innerText = "";

        firstNumber = "";
        secondNumber = "";
        operator = "";

        isCalculated = false;

    }

    if (operator === "") {

        if (!firstNumber.includes(".")) {

            if (firstNumber === "") {
                firstNumber = "0";
            }

            firstNumber += ".";
            main_screen.innerText = firstNumber;

        }

    }

    else {

        if (!secondNumber.includes(".")) {

            if (secondNumber === "") {
                secondNumber = "0";
            }

            secondNumber += ".";
            main_screen.innerText = secondNumber;

        }

    }

});


// Operator Buttons

operators.forEach(item => {

    item.addEventListener("click", () => {

        if (isCalculated) {

            firstNumber = main_screen.innerText;
            secondNumber = "";

            isCalculated = false;

        }

        if (firstNumber === "") {
            return;
        }


        // Replace operator if second number is not entered

        if (secondNumber === "") {

            operator = item.dataset.operator;

            prev_calculations.innerText =
                `${firstNumber} ${operator}`;

            return;

        }


        // Chaining

        let result = calculate(firstNumber, operator, secondNumber);


        if (result === "Not defined") {

            main_screen.innerText = result;

            firstNumber = "";
            secondNumber = "";
            operator = "";

            prev_calculations.innerText = "";

            isCalculated = false;

            return;

        }


        prev_calculations.innerText =
            `${firstNumber} ${operator} ${secondNumber} = ${result}`;


        firstNumber = String(result);
        secondNumber = "";

        operator = item.dataset.operator;

        main_screen.innerText = result;

        prev_calculations.innerText += ` ${operator}`;

    });

});


// Number Buttons

numbers.forEach(item => {

    item.addEventListener("click", () => {

        if (isCalculated) {

            main_screen.innerText = "";
            prev_calculations.innerText = "";

            firstNumber = "";
            secondNumber = "";
            operator = "";

            isCalculated = false;

        }

        if (operator === "") {

            firstNumber += item.dataset.number;
            main_screen.innerText = firstNumber;

        }

        else {

            secondNumber += item.dataset.number;
            main_screen.innerText = secondNumber;

        }

    });

});


// Equal Button

equal.addEventListener("click", () => {

    if (firstNumber === "" || secondNumber === "" || operator === "") {
        return;
    }


    let result = calculate(firstNumber, operator, secondNumber);


    if (result === "Not defined") {

        main_screen.innerText = result;

        firstNumber = "";
        secondNumber = "";
        operator = "";

        prev_calculations.innerText = "";

        isCalculated = false;

        return;

    }


    prev_calculations.innerText =
        `${firstNumber} ${operator} ${secondNumber} =`;


    main_screen.innerText = result;

    firstNumber = "";
    secondNumber = "";
    operator = "";

    isCalculated = true;

});


// Keyboard Input

document.addEventListener("keydown", (e) => {

    const pressedKey = e.key;


    // Numbers

    if (pressedKey >= "0" && pressedKey <= "9") {

        numbers.forEach(item => {

            if (item.dataset.number === pressedKey) {
                item.click();
            }

        });

    }


    // Operators

    else if (pressedKey === "+") {

        document.querySelector('[data-operator="+"]').click();

    }

    else if (pressedKey === "-") {

        document.querySelector('[data-operator="-"]').click();

    }

    else if (pressedKey === "*") {

        document.querySelector('[data-operator="X"]').click();

    }

    else if (pressedKey === "/") {

        e.preventDefault();

        document.querySelector('[data-operator="/"]').click();

    }

    else if (pressedKey === "%") {

        document.querySelector('[data-operator="%"]').click();

    }


    // Equal

    else if (pressedKey === "Enter" || pressedKey === "=") {

        equal.click();

    }


    // Delete

    else if (pressedKey === "Backspace") {

        DE.click();

    }


    // AC

    else if (pressedKey === "Escape") {

        AC.click();

    }


    // Decimal

    else if (pressedKey === ".") {

        dot.click();

    }

});