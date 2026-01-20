const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let input = "";

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (button.classList.contains("backspace")) {
      input = input.slice(0, -1);
      display.value = input;
      return;
    }

    if (value === "=") {
      calculate();
      return;
    }

    append(value);
  });
});

function append(value) {
  if (value === "×") value = "*";
  if (value === "÷") value = "/";
  if (value === "−") value = "-";
  if (value === "^") value = "**";

  input += value;
  display.value = input;
}

function calculate() {
  try {
    input = eval(input).toString();
    display.value = input;
  } catch {
    display.value = "Error";
    input = "";
  }
}

/* Keyboard Support */
document.addEventListener("keydown", e => {
  if (/[0-9.+\-*/%]/.test(e.key)) append(e.key);
  if (e.key === "Enter") calculate();
  if (e.key === "Backspace") {
    input = input.slice(0, -1);
    display.value = input;
  }
});