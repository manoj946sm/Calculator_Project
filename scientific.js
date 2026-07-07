// ==========================
// Scientific Calculator
// ==========================

const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.dataset.value;
        const action = button.dataset.action;

        if (value) {
            appendValue(value);
            return;
        }

        switch (action) {

            case "clear":
                clearDisplay();
                break;

            case "delete":
                deleteLast();
                break;

            case "equals":
                calculate();
                break;

            case "sign":
                toggleSign();
                break;

            case "sqrt":
                squareRoot();
                break;

            case "square":
                square();
                break;

            case "cube":
                cube();
                break;

            case "inverse":
                inverse();
                break;

            case "absolute":
                absolute();
                break;

            case "pi":
                insertPi();
                break;

            case "factorial":
                factorial();
                break;
        }

    });

});

// ==========================
// Basic Functions
// ==========================

function appendValue(value) {

    if (display.value === "0" || display.value === "Error") {
        display.value = value;
    } else {
        display.value += value;
    }

}

function clearDisplay() {
    display.value = "0";
}

function deleteLast() {

    display.value = display.value.slice(0, -1);

    if (display.value === "") {
        display.value = "0";
    }

}

function calculate() {

    try {

        display.value = eval(display.value);

    } catch {

        display.value = "Error";

    }

}

// ==========================
// Scientific Functions
// ==========================

function toggleSign() {

    let number = Number(display.value);

    if (!isNaN(number)) {
        display.value = number * -1;
    }

}

function squareRoot() {

    let number = Number(display.value);

    if (number >= 0) {
        display.value = Math.sqrt(number);
    } else {
        display.value = "Error";
    }

}

function square() {

    let number = Number(display.value);
    display.value = Math.pow(number, 2);

}

function cube() {

    let number = Number(display.value);
    display.value = Math.pow(number, 3);

}

function inverse() {

    let number = Number(display.value);

    if (number !== 0) {
        display.value = 1 / number;
    } else {
        display.value = "Error";
    }

}

function absolute() {

    display.value = Math.abs(Number(display.value));

}

function insertPi() {

    if (display.value === "0") {
        display.value = Math.PI;
    } else {
        display.value += Math.PI;
    }

}

function factorial() {

    let number = Number(display.value);

    if (number < 0 || !Number.isInteger(number)) {
        display.value = "Error";
        return;
    }

    let result = 1;

    for (let i = 2; i <= number; i++) {
        result *= i;
    }

    display.value = result;

}