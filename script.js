
let expression = "";
let display = document.querySelector("#display");

// ==================================
// MATHEMATICAL FUNCTIONS
// ==================================

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

function modulus(a, b) {
    return a % b;
}


// ==================================
// TOKENIZER
// ==================================

function tokenize(expression) {
    return expression.match(/\d+|[+\-*/%]/g);
}


// ==================================
// CALCULATION ENGINE
// ==================================

function calculateExpression(expression) {

    let tokens = tokenize(expression);

    if (!tokens || tokens.join("") !== expression.replace(/\s/g, "")) {
        throw new Error("Invalid expression");
    }

    // Validate number/operator sequence
    for (let i = 0; i < tokens.length; i++) {

        if (i % 2 === 0) {
            if (!Number.isFinite(Number(tokens[i]))) {
                throw new Error("Invalid number");
            }
        }
        else {
            if (!["+", "-", "*", "/", "%"].includes(tokens[i])) {
                throw new Error("Invalid operator");
            }
        }
    }

    if (tokens.length % 2 === 0) {
        throw new Error("Incomplete expression");
    }

    // PASS 1: Multiplication, division, modulus

    let i = 1;

    while (i < tokens.length) {

        let operator = tokens[i];

        if (operator === "*" || operator === "/" || operator === "%") {

            let a = Number(tokens[i - 1]);
            let b = Number(tokens[i + 1]);
            let result;

            if (operator === "*") {
                result = multiply(a, b);
            }
            else if (operator === "/") {
                if (b === 0) throw new Error("Cannot divide by zero");
                result = divide(a, b);
            }
            else if (operator === "%") {
                if (b === 0) throw new Error("Cannot divide by zero");
                result = modulus(a, b);
            }

            tokens.splice(i - 1, 3, String(result));

        }
        else {
            i += 2;
        }
    }

    // PASS 2: Addition and subtraction

    i = 1;

    while (i < tokens.length) {

        let a = Number(tokens[i - 1]);
        let b = Number(tokens[i + 1]);
        let operator = tokens[i];
        let result;

        if (operator === "+") {
            result = add(a, b);
        }
        else if (operator === "-") {
            result = subtract(a, b);
        }

        tokens.splice(i - 1, 3, String(result));
    }

    return Number(tokens[0]);
}


// ==================================
// KEYBOARD LISTENER
// ==================================

document.addEventListener("keydown", function(event) {

    if (
        (event.key >= "0" && event.key <= "9") ||
        ["+", "-", "*", "/", "%"].includes(event.key)
    ) {
        expression += event.key;
    }

    else if (event.key === "Enter") {

        event.preventDefault();

        try {
            let result = calculateExpression(expression);
            expression = String(result);
        }
        catch (error) {
            expression = "";
            display.textContent = "Error";
            return;
        }
    }

    else if (event.key === "Backspace") {

        event.preventDefault();
        expression = expression.slice(0, -1);

    }

    else if (event.key === "Delete") {
        expression = "";
    }

    else {
        console.log("Invalid Key");
    }

    display.textContent = expression || "0";

});


// ==================================
// MOUSE CLICK LISTENER
// ==================================

let buttons = document.querySelectorAll("button");

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        if (button.textContent === "C") {
            expression = "";
        }

        else if (button.textContent === "=") {

            try {
                let result = calculateExpression(expression);
                expression = String(result);
            }
            catch (error) {
                expression = "";
                display.textContent = "Error";
                return;
            }
        }

        else if (button.textContent === "⌫") {
            expression = expression.slice(0, -1);
        }

        else {
            expression += button.textContent;
        }

        display.textContent = expression || "0";

    });

});

// THEME SWITCHER

let themeSwitch = document.querySelector("#theme-switch");
let calculator = document.querySelector("#calculator");
let themeTitle = document.querySelector("#theme-title");

function updateTheme() {
    calculator.dataset.theme = themeSwitch.value;
    themeTitle.textContent = themeSwitch.value.toUpperCase();
}

updateTheme();

themeSwitch.addEventListener("change", updateTheme);
// ==================================
// TEMPORARY TESTS
// ==================================

console.log(calculateExpression("250/5+30*2")); 
// 110

console.log(calculateExpression("12+5*3-4"));
// 23

console.log(calculateExpression("100/5/2"));
// 10
