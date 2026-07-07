// ==========================
// Programmer Calculator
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

            case "not":
                bitwiseNot();
                break;

            case "binary":
                convertToBinary();
                break;

            case "decimal":
                convertToDecimal();
                break;

            case "hex":
                convertToHex();
                break;

            case "octal":
                convertToOctal();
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
// Programmer Functions
// ==========================

function bitwiseNot() {

    const number = Number(display.value);

    if (!isNaN(number)) {
        display.value = ~number;
    }

}

function convertToBinary() {

    const number = Number(display.value);

    if (!isNaN(number)) {
        display.value = number.toString(2);
    }

}

function convertToDecimal() {

    const binary = display.value;

    if (/^[01]+$/.test(binary)) {
        display.value = parseInt(binary, 2);
    } else {
        display.value = "Error";
    }

}

function convertToHex() {

    const number = Number(display.value);

    if (!isNaN(number)) {
        display.value = number.toString(16).toUpperCase();
    }

}

function convertToOctal() {

    const number = Number(display.value);

    if (!isNaN(number)) {
        display.value = number.toString(8);
    }

}