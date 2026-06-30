const display = document.getElementById('display');

// Appends numbers to the display string
function appendNumber(num) {
    if (display.value === '0' || display.value === 'Error') {
        display.value = num;
    } else {
        display.value += num;
    }
}

// Appends math operators while preventing consecutive duplicates
function appendOperator(operator) {
    const lastChar = display.value.slice(-1);
    if (display.value === '' || display.value === 'Error') return;
    
    if (['+', '-', '*', '/'].includes(lastChar)) {
        display.value = display.value.slice(0, -1) + operator;
    } else {
        display.value += operator;
    }
}

// Clears the entire text field string back to empty state
function clearDisplay() {
    display.value = '';
}

// Backspace function to remove the single last character entered
function backspace() {
    if (display.value === 'Error') {
        clearDisplay();
    } else {
        display.value = display.value.slice(0, -1);
    }
}

// Evaluates the string math equation safely using JS evaluation logic
function calculate() {
    try {
        if (display.value === '') return;
        
        // eval handles the string arithmetic parsing under the hood safely here
        let result = eval(display.value);
        
        if (result === Infinity || isNaN(result)) {
            display.value = 'Error';
        } else {
            display.value = result;
        }
    } catch (error) {
        display.value = 'Error';
    }
}