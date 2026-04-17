const display = document.getElementById("display");
const buttons = document.querySelectorAll("button[data-value]");
const equalsButton = document.getElementById("equals");
const clearButton = document.getElementById("clear");

let expression = "";

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.dataset.value;

    if (expression === "" && ["+", "-", "*", "/"].includes(value)) {
      return;
    }

    expression += value;
    display.value = expression;
  });
});

equalsButton.addEventListener("click", () => {
  try {
    const result = eval(expression);

    if (!isFinite(result)) {
      display.value = "Ошибка";
      expression = "";
      return;
    }

    expression = String(result);
    display.value = expression;
  } catch (error) {
    display.value = "Ошибка";
    expression = "";
  }
});

clearButton.addEventListener("click", () => {
  expression = "";
  display.value = "0";
});
