const resultInput = document.getElementById('result');
const buttons = document.querySelector('.buttons');

let currentInput = '0'; // The number currently being typed
let operator = null;    // The current operator
let previousInput = null; // The result of the previous operation
let waitingForSecond = false; // чи чекаємо наступне число

// Оновити дисплей
function updateDisplay(value) {
    resultInput.value = value;
}

// Натискання цифри
function handleDigit(digit) {
    if (waitingForSecond) {
        currentInput = digit;
        waitingForSecond = false;
    } else {
        currentInput = currentInput === '0' ? digit : currentInput + digit;
    }
    updateDisplay(currentInput);
}

// Натискання десяткової крапки
function handleDecimal() {
    if (waitingForSecond) {
        currentInput = '0.';
        waitingForSecond = false;
        updateDisplay(currentInput);
        return;
    }

    if (!currentInput.includes('.')) {
        currentInput += '.';
        updateDisplay(currentInput);
    }
}

// Обчислення
function calculate(a, b, op) {
    switch (op) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        case '/': return b === 0 ? 'Error' : a / b;
        default: return b;
    }
}

// Обробка операторів
function handleOperator(nextOp) {
    const inputValue = parseFloat(currentInput);

    if (previousInput === null) {
        previousInput = inputValue;
    } else if (operator) {
        const result = calculate(previousInput, inputValue, operator);
        previousInput = result;
        updateDisplay(result);
    }

    operator = nextOp;
    waitingForSecond = true;
}

// Натискання "="
function handleEquals() {
    if (operator === null || waitingForSecond) return;

    const inputValue = parseFloat(currentInput);
    const result = calculate(previousInput, inputValue, operator);

    updateDisplay(result);

    previousInput = result;
    operator = null;
    waitingForSecond = false;
}

// Очистка "C"
function clearAll() {
    currentInput = '0';
    operator = null;
    previousInput = null;
    waitingForSecond = false;
    updateDisplay('0');
}

// Головний обробник натискання кнопок
buttons.addEventListener('click', (e) => {
    const btn = e.target;
    if (!btn.dataset.value) return;

    const value = btn.dataset.value;

    if (!isNaN(value)) {
        handleDigit(value);
    } else if (value === '.') {
        handleDecimal();
    } else if (value === 'C') {
        clearAll();
    } else if (value === '=') {
        handleEquals();
    } else {
        handleOperator(value);
    }
});
