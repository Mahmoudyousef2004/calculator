/**
 * ============================================
 *  INTERACTIVE CALCULATOR - JavaScript Basics
 *  Week 08 - Task 01
 * ============================================
 */

// Get DOM Elements
const currentDisplay = document.getElementById("currentDisplay");
const previousDisplay = document.getElementById("previousDisplay");
const numberButtons = document.querySelectorAll("[data-number]");
const operatorButtons = document.querySelectorAll("[data-operator]");
const clearBtn = document.getElementById("clearBtn");
const backspaceBtn = document.getElementById("backspaceBtn");
const equalsBtn = document.getElementById("equalsBtn");

// State Variables
let currentValue = "0";
let previousValue = "";
let operator = null;
let shouldResetDisplay = false;

const OPERATOR_SYMBOLS = {
    "+": "+",
    "-": "−",
    "*": "×",
    "/": "÷",
    "%": "%"
};

// Clear active class from operator buttons
function clearActiveOperator() {
    operatorButtons.forEach((btn) => {
        btn.classList.remove("active");
    });
}

// Helper: Update Display
function updateDisplay() {
    let displayValue = currentValue;

    if (displayValue !== "Error" && displayValue.length > 12) {
        const numericValue = parseFloat(displayValue);
        displayValue = Number.isFinite(numericValue)
            ? numericValue.toExponential(6)
            : "Error";
    }

    currentDisplay.textContent = displayValue;
}

// Number Button Click Handler
function appendNumber(number) {
    if (currentValue === "Error") {
        clearCalculator();
    }

    if (shouldResetDisplay) {
        currentValue = number === "." ? "0." : number;
        shouldResetDisplay = false;
        clearActiveOperator();
        updateDisplay();
        return;
    }

    if (number === "." && currentValue.includes(".")) {
        return;
    }

    if (currentValue === "0" && number !== ".") {
        currentValue = number;
    } else if (currentValue.length < 15) {
        currentValue += number;
    }

    updateDisplay();
}

numberButtons.forEach((button) => {
    button.addEventListener("click", () => {
        appendNumber(button.dataset.number);
    });
});

// Operator Button Click Handler
function chooseOperator(op) {
    if (currentValue === "Error") {
        return;
    }

    if (operator !== null && !shouldResetDisplay) {
        calculate();
        if (currentValue === "Error") {
            return;
        }
    }

    previousValue = currentValue;
    operator = op;
    shouldResetDisplay = true;
    previousDisplay.textContent = `${previousValue} ${OPERATOR_SYMBOLS[op] || op}`;

    clearActiveOperator();
    operatorButtons.forEach((btn) => {
        if (btn.dataset.operator === op) {
            btn.classList.add("active");
        }
    });
}

operatorButtons.forEach((button) => {
    button.addEventListener("click", () => {
        chooseOperator(button.dataset.operator);
    });
});

// Calculate Function
function calculate() {
    if (operator === null || previousValue === "" || shouldResetDisplay) {
        return;
    }

    const prev = parseFloat(previousValue);
    const curr = parseFloat(currentValue);
    let result;

    switch (operator) {
        case "+":
            result = prev + curr;
            break;
        case "-":
            result = prev - curr;
            break;
        case "*":
            result = prev * curr;
            break;
        case "/":
            if (curr === 0) {
                currentValue = "Error";
                previousValue = "";
                operator = null;
                shouldResetDisplay = true;
                previousDisplay.textContent = "";
                clearActiveOperator();
                updateDisplay();
                return;
            }
            result = prev / curr;
            break;
        case "%":
            if (curr === 0) {
                currentValue = "Error";
                previousValue = "";
                operator = null;
                shouldResetDisplay = true;
                previousDisplay.textContent = "";
                clearActiveOperator();
                updateDisplay();
                return;
            }
            result = prev % curr;
            break;
        default:
            return;
    }

    if (!Number.isFinite(result)) {
        currentValue = "Error";
    } else {
        currentValue = Number(result.toPrecision(12)).toString();
    }

    previousDisplay.textContent = `${previousValue} ${OPERATOR_SYMBOLS[operator] || operator} ${curr} =`;
    operator = null;
    previousValue = "";
    shouldResetDisplay = true;
    clearActiveOperator();
    updateDisplay();
}

equalsBtn.addEventListener("click", calculate);

// Clear Function
function clearCalculator() {
    currentValue = "0";
    previousValue = "";
    operator = null;
    shouldResetDisplay = false;
    previousDisplay.textContent = "";
    clearActiveOperator();
    updateDisplay();
}

// Backspace Function
function backspace() {
    if (currentValue === "Error") {
        clearCalculator();
        return;
    }

    if (shouldResetDisplay) {
        return;
    }

    currentValue = currentValue.slice(0, -1);
    if (currentValue === "" || currentValue === "-") {
        currentValue = "0";
    }

    updateDisplay();
}

clearBtn.addEventListener("click", clearCalculator);
backspaceBtn.addEventListener("click", backspace);

// Keyboard Support
document.addEventListener("keydown", function (event) {
    const key = event.key;

    if ((key >= "0" && key <= "9") || key === ".") {
        appendNumber(key);
    } else if (["+", "-", "*", "/", "%"].includes(key)) {
        event.preventDefault();
        chooseOperator(key);
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    } else if (key === "Escape") {
        event.preventDefault();
        clearCalculator();
    } else if (key === "Backspace") {
        event.preventDefault();
        backspace();
    }
});

updateDisplay();
