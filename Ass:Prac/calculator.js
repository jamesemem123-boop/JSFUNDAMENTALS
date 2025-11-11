// Add number or symbol to the display
function appendValue(value) {
  document.getElementById("display").value += value;
}

// Clear the display
function clearDisplay() {
  document.getElementById("display").value = "";
}

// Calculate result safely
function calculateResult() {
  let display = document.getElementById("display");
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
}

// Delete last
function deleteLast (){
    let display = document.getElementById("display");
    display.value = display.value.slice(0, -1);
}

// √ Square root
function squareRoot() {
  let display = document.getElementById("display");
  display.value = Math.sqrt(display.value);
}

// x² Power of 2
function power() {
  let display = document.getElementById("display");
  display.value = Math.pow(display.value, 2);
}

// % Percentage
function percentage() {
  let display = document.getElementById("display");
  display.value = display.value / 100;
}

// sin()
function sin() {
  let display = document.getElementById("display");
  display.value = Math.sin(toRadians(display.value));
}

// cos()
function cos() {
  let display = document.getElementById("display");
  display.value = Math.cos(toRadians(display.value));
}

// tan()
function tan() {
  let display = document.getElementById("display");
  display.value = Math.tan(toRadians(display.value));
}

// log() base 10
function log() {
  let display = document.getElementById("display");
  display.value = Math.log10(display.value);
}

// Helper: convert degrees to radians
function toRadians(angle) {
  return angle * (Math.PI / 180);
}

// DARK MODE FUNCTION
function setDarkMode() {
  document.body.classList.add("dark-mode");
}

// LIGHT MODE FUNCTION
function setLightMode() {
  document.body.classList.remove("dark-mode");
}


