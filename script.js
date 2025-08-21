
// Get elements
let conversionType = document.getElementById("conversionType");
let valueInput = document.getElementById("value");
let fromSelect = document.querySelectorAll("#convert")[0];
let toSelect = document.querySelectorAll("#convert")[1];
let resultDisplay = document.getElementById("resultDisplay");
let convertButton = document.getElementById("convertBtn");

// Define unit options
const units = {
  length: ["Meter", "Kilometer", "Mile"],
  weight: ["Gram", "Kilogram", "Pound"],
  temperature: ["Celsius", "Fahrenheit", "Kelvin"],
  currency: ["USD", "INR", "EUR"]
};

// Load units when type changes
conversionType.addEventListener("change", function () {
  const selectedType = this.value;
  loadUnits(selectedType);
});

function loadUnits(type) {
  fromSelect.innerHTML = "";
  toSelect.innerHTML = "";
  resultDisplay.textContent = "";

  if (type === "currency" && !isPremiumUser()) {
    resultDisplay.textContent = "Currency converter is for premium users only.";
    return;
  }

  units[type].forEach(unit => {
    const fromOption = document.createElement("option");
    fromOption.value = unit;
    fromOption.textContent = unit;

    const toOption = document.createElement("option");
    toOption.value = unit;
    toOption.textContent = unit;

    fromSelect.appendChild(fromOption);
    toSelect.appendChild(toOption);
  });
}

// Handle button click
convertButton.addEventListener("click", function () {
  performConversion();
});

// Conversion logic
function isPremiumUser() {
  return true; // Set to false to simulate free user
}

function performConversion() {
  const type = conversionType.value;
  const value = parseFloat(valueInput.value);
  const from = fromSelect.value;
  const to = toSelect.value;

  if (isNaN(value)) {
    resultDisplay.textContent = "Please enter a valid number.";
    return;
  }

  if (!from || !to) {
    resultDisplay.textContent = "Please select both units.";
    return;
  }

  let result;

  if (type === "length") result = convertLength(value, from, to);
  else if (type === "weight") result = convertWeight(value, from, to);
  else if (type === "temperature") result = convertTemperature(value, from, to);
  else if (type === "currency") result = convertCurrency(value, from, to);

  resultDisplay.textContent = `Result: ${result}${to}`;
}

// Conversion functions
function convertLength(value, from, to) {
  const factors = {
    Meter: 1,
    Kilometer: 1000,
    Mile: 1609.34
  };
  return ((value * factors[from]) / factors[to]).toFixed(2);
}

function convertWeight(value, from, to) {
  const factors = {
    Gram: 1,
    Kilogram: 1000,
    Pound: 453.592
  };
  return ((value * factors[from]) / factors[to]).toFixed(2);
}

function convertTemperature(value, from, to) {
  if (from === to) return value;

  let result;

  if (from === "Celsius") {
    result = to === "Fahrenheit" ? (value * 9 / 5 + 32) : (value + 273.15);
  } else if (from === "Fahrenheit") {
    result = to === "Celsius" ? (value - 32) * 5 / 9 : ((value - 32) * 5 / 9 + 273.15);
  } else if (from === "Kelvin") {
    result = to === "Celsius" ? value - 273.15 : ((value - 273.15) * 9 / 5 + 32);
  }

  return result.toFixed(2);
}

function convertCurrency(value, from, to) {
  const rates = {
    USD: 1,
    INR: 83,
    EUR: 0.9
  };
  return ((value / rates[from]) * rates[to]).toFixed(2);
}
