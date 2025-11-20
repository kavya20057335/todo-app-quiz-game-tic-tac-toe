const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

// Add event listeners for button clicks
buttons.forEach(btn => {
    btn.addEventListener("click", () => handleInput(btn.dataset.key));
});

// Handle keyboard inputs
document.addEventListener("keydown", (event) => {
    const validKeys = "0123456789+-*/.";
    if (validKeys.includes(event.key) || ["Enter", "Backspace"].includes(event.key)) {
        event.preventDefault();
        handleInput(event.key);
    }
});

// Main input handler
function handleInput(key) {
    if (key === "C") {
        display.value = "";
        return;
    }

    if (key === "Backspace") {
        display.value = display.value.slice(0, -1);
        return;
    }

    if (key === "Enter") {
        calculateResult();
        return;
    }

    display.value += key;
}

// Calculate expression with error handling
function calculateResult() {
    try {
        if (display.value === "") {
            display.value = "Error";
            setTimeout(() => display.value = "", 1000);
            return;
        }

        let result = eval(display.value); // Using eval for simple calculator

        if (!isFinite(result)) throw "Math Error";

        display.value = result;
    } catch (error) {
        display.value = "Error";
        setTimeout(() => display.value = "", 1000);
    }
}
