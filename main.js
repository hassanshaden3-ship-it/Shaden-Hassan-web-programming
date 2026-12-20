var display = document.getElementById("display");
var buttons = document.querySelectorAll(".keys button");

var firstNumber = 0;
var operator = "";
var currentNumber = "0";
var newNumber = true;
var calculationHistory = [];
// number screen=currentnumber 
function updateDisplay() {
    if (display) display.textContent = currentNumber;
}

function addNumber(number) {
    if (newNumber || currentNumber === "Error") {
        currentNumber = number;
        newNumber = false;
    } else if (currentNumber === "0") {
        currentNumber = number;
    } else {
        currentNumber += number;
    }
    updateDisplay();
}
//0.000
function addDecimal() {
    if (newNumber) {
        currentNumber = "0.";
        newNumber = false;
    } else if (!currentNumber.includes(".")) {
        currentNumber += ".";
    }
    updateDisplay();
}
//op = operator   !new number=false     current number et7wle l num bdl string 
function chooseOperator(op) {
    if (operator && !newNumber) calculate();
    firstNumber = Number(currentNumber);
    operator = op;
    newNumber = true;
}

function calculate() {
    //  if no op stop  
    if (!operator) return;

    var secondNumber = Number(currentNumber);
    var result = 0;
    // ÷
    if (operator === "/" && secondNumber === 0) {
        currentNumber = "Error";
        operator = "";
        newNumber = true;
        updateDisplay();
        return;
    }
    // object  key : value  key + 
    var operations = {
        "+": firstNumber + secondNumber,
        "-": firstNumber - secondNumber,
        "*": firstNumber * secondNumber,
        "/": firstNumber / secondNumber
    };

    result = operations[operator];
    //
    if (!isFinite(result)) {
        currentNumber = "Error";
    } else {
        var expression = firstNumber + " " + operator + " " + secondNumber;
        //0.33333333 اعرض كام رقم   number lt7wel tofixed l num    addhistory  3 + 5 =8  
        result = Number(result.toFixed(8));
        currentNumber = String(result);
        addHistory(expression, result);
    }

    operator = "";
    newNumber = true;
    updateDisplay();
}
// c 
function clearCalculator() {
    currentNumber = "0"; // string currentnumber 
    firstNumber = 0;
    operator = "";
    newNumber = true;
    updateDisplay();
}
// 123 delete =12    ..... 12 delete =1  .... 1 delete =0 
function deleteNumber() {
    if (newNumber == true) {
        return;
    }

    if (currentNumber.length > 1) {
        currentNumber = currentNumber.substring(0, currentNumber.length - 1);
    } else {
        currentNumber = "0";
    }

    updateDisplay();
}
//  % 
function percentage() {
    currentNumber = String(Number(currentNumber) / 100);
    newNumber = true;
    updateDisplay();
}
// + w -       -1x5=-5        -1x-5 =5 
function changeSign() {
    if (currentNumber === "0" || currentNumber === "Error") return;
    currentNumber = String(Number(currentNumber) * -1);
    updateDisplay();
}
//    بدل ما اكتب كود كود    اشغل الزارير لما ادوس عليها 
buttons.forEach(function (button) {
    // استنى لحد ما اعمل click 
    button.addEventListener("click", function () {
        // bgeb el value nm html  5   /  +
        var value = button.getAttribute("data-value");

        if (value >= "0" && value <= "9") addNumber(value);
        else if (value === ".") addDecimal();
        else if (["+", "-", "*", "/"].includes(value)) chooseOperator(value);
        else if (value === "=") calculate();
        else if (value === "C") clearCalculator();
        else if (value === "delete") deleteNumber();
        else if (value === "%") percentage();
        else if (value === "sign") changeSign();
    });
});
// array.unshift   pop 
function addHistory(expression, result) {
    calculationHistory.unshift({
        expression: expression,
        result: result
    });

    if (calculationHistory.length > 10) {
        calculationHistory.pop();
    }

    saveHistory();
    showHistory();
}

function showHistory() {
    var historyList = document.getElementById("history-list");
    if (!historyList) return;
    // delete anything in list  
    historyList.innerHTML = "";

    calculationHistory.forEach(function (item) {

        var li = document.createElement("li");
        var button = document.createElement("button");

        button.textContent = item.expression + " = " + item.result;

        button.addEventListener("click", function () {
            currentNumber = String(item.result);
            firstNumber = 0;
            operator = "";
            newNumber = true;
            updateDisplay();
        });

        li.appendChild(button);
        historyList.appendChild(li);
    });
}
// storage = only strige 
function saveHistory() {
    localStorage.setItem("calculatorHistory", JSON.stringify(calculationHistory));
}
//
function loadHistory() {
    var savedHistory = localStorage.getItem("calculatorHistory");

    if (savedHistory) {
        try {
            // array w object 
            calculationHistory = JSON.parse(savedHistory);
            // if is not array  calculationHistory is emty 
            if (!Array.isArray(calculationHistory)) calculationHistory = [];
        } catch (error) {
            calculationHistory = [];
        }
    }

    showHistory();
}

var clearHistoryButton = document.getElementById("clear-history");

if (clearHistoryButton) {
    clearHistoryButton.addEventListener("click", function () {
        calculationHistory = [];
        localStorage.removeItem("calculatorHistory");
        showHistory();
    });
}
// keyboord 
document.addEventListener("keydown", function (event) {
    var key = event.key;
    var active = document.activeElement;
//لو بيكتب اى حاجه من دول مش هخليه يتخدم ال calculater 
    if (["INPUT", "SELECT", "TEXTAREA"].includes(active.tagName)) return;

    if (key >= "0" && key <= "9") addNumber(key);
    else if (key === ".") addDecimal();
    else if (["+", "-", "*", "/"].includes(key)) chooseOperator(key);
    else if (key === "Enter" || key === "=") calculate();
    else if (key === "Backspace") deleteNumber();
    else if (key === "Escape") clearCalculator();
    else if (key === "%") percentage();
});

var unitType = document.getElementById("unit-type"); // type 
var fromUnit = document.getElementById("from-unit");// el unit elly 3ndoo
var toUnit = document.getElementById("to-unit");// el unit elly hy7wl leha 
var fromValue = document.getElementById("from-value");// number 
var toValue = document.getElementById("to-value");// output 
// object  el t7weel 
var unitRates = {
    length: { m: 1, km: 1000, cm: 0.01 },
    weight: { kg: 1, g: 0.001, lb: 0.453592 }
};
// el t7weel 
function changeUnits() {
    if (!unitType || !fromUnit || !toUnit) return;

    var options = {
        length: ["m", "km", "cm"],
        weight: ["kg", "g", "lb"],
        temperature: ["C", "F", "K"]
    };

    fromUnit.innerHTML = ""; // غير من الطول للعرض ف انا بمسح الطول 
    toUnit.innerHTML = "";// بمسح اختيارا الطول 

    options[unitType.value].forEach(function (unit) {
        [fromUnit, toUnit].forEach(function (select) {
            var option = document.createElement("option");
            option.value = unit; // value 
            option.textContent = unit;// اللى بيظهر لل user 
            select.appendChild(option);
        });
    });

    if (toUnit.options.length > 1) toUnit.selectedIndex = 1;
    convertUnits();
}

function convertUnits() {
    if (!unitType || !fromUnit || !toUnit || !fromValue || !toValue) return;

    var value = Number(fromValue.value);
    var type = unitType.value;
    var result = 0;

    if (fromValue.value === "" || isNaN(value)) {
        toValue.value = "";
        return;
    }

    if (type === "temperature") {
        var celsius = value;

        if (fromUnit.value === "F") celsius = (value - 32) * 5 / 9;
        else if (fromUnit.value === "K") celsius = value - 273.15;

        if (toUnit.value === "C") result = celsius;
        else if (toUnit.value === "F") result = celsius * 9 / 5 + 32;
        else result = celsius + 273.15;

    } else {
        if (!unitRates[type]) {
            toValue.value = "";
            return;
        }

        result = value * unitRates[type][fromUnit.value] / unitRates[type][toUnit.value];
    }

    toValue.value = Number(result.toFixed(4));
}

if (unitType) unitType.addEventListener("change", changeUnits);
if (fromValue) fromValue.addEventListener("input", convertUnits);
if (fromUnit) fromUnit.addEventListener("change", convertUnits);
if (toUnit) toUnit.addEventListener("change", convertUnits);

var currencyAmount = document.getElementById("currency-amount");
var fromCurrency = document.getElementById("from-currency");
var toCurrency = document.getElementById("to-currency");
var currencyResult = document.getElementById("currency-result");

var currencyRates = {
    EGP: 1,
    USD: 50,
    EUR: 54
};

function convertCurrency() {
    if (!currencyAmount || !fromCurrency || !toCurrency || !currencyResult) return;

    var amount = Number(currencyAmount.value);

    if (currencyAmount.value === "" || isNaN(amount) || amount < 0) {
        currencyResult.textContent = "Enter a valid amount";
        return;
    }

    var fromRate = currencyRates[fromCurrency.value];
    var toRate = currencyRates[toCurrency.value];

    if (!fromRate || !toRate) {
        currencyResult.textContent = "Invalid currency";
        return;
    }

    currencyResult.textContent = (amount * fromRate / toRate).toFixed(2);
}

if (currencyAmount) currencyAmount.addEventListener("input", convertCurrency);
if (fromCurrency) fromCurrency.addEventListener("change", convertCurrency);
if (toCurrency) toCurrency.addEventListener("change", convertCurrency);
// Dark Mode
var themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {
    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            themeToggle.textContent = "Light Mode";
        } else {
            themeToggle.textContent = "Dark Mode";
        }

    });
}
loadHistory();
updateDisplay();
changeUnits();
convertCurrency();
