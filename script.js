const form = document.getElementById("temp-form");
const input = document.getElementById("temp-input");
const fromUnit = document.getElementById("unit-select");
const toUnit = document.getElementById("unit-target");
const output = document.getElementById("output");
const error = document.getElementById("error-msg");

// Conversion helpers
function toCelsius(value, unit) {
  switch(unit) {
    case "celsius": return value;
    case "fahrenheit": return (value - 32) * 5 / 9;
    case "kelvin": return value - 273.15;
  }
}

function fromCelsius(value, unit) {
  switch(unit) {
    case "celsius": return value;
    case "fahrenheit": return value * 9 / 5 + 32;
    case "kelvin": return value + 273.15;
  }
}

function formatTemp(value, unit) {
  const rounded = Math.round(value * 1000) / 1000;
  const symbol = unit === "celsius" ? "°C" : unit === "fahrenheit" ? "°F" : "K";
  return `${rounded} ${symbol}`;
}

// Event listener
form.addEventListener("submit", (e) => {
  e.preventDefault();
  error.textContent = "";
  output.textContent = "—";

  const val = input.value.trim();
  if(val === "" || isNaN(val)) {
    error.textContent = "Please enter a valid number";
    return;
  }

  const num = Number(val);
  const valueC = toCelsius(num, fromUnit.value);
  const converted = fromCelsius(valueC, toUnit.value);

  output.textContent = formatTemp(converted, toUnit.value);
});
