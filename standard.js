// ==========================
// Standard Calculator
// ==========================

const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {
    button.addEventListener("click", () => {

        const value = button.dataset.value;

        switch (value) {

            case "AC":
                clearDisplay();
                break;

            case "DE":
                deleteLast();
                break;

            case "+/-":
                toggleSign();
                break;

            case "=":
                calculate();
                break;

            default:
                appendValue(value);
        }

    });
});

// ==========================
// Calculator Functions
// ==========================

function appendValue(value) {

    if (display.value === "0" || display.value === "Error") {
        display.value = value;
    }
    else {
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

function toggleSign() {

    let number = Number(display.value);

    if (!isNaN(number)) {
        display.value = number * -1;
    }

}

function calculate() {

    try {

        display.value = eval(display.value);

    }
    catch {

        display.value = "Error";

    }

}