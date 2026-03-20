// Calculator program with history tracking

// Array to store calculation history
let history = [];

// Function to add a calculation to history
function addToHistory(num1, num2, operator, result) {
    history.push({
        operand1: num1,
        operand2: num2,
        operator: operator,
        result: result
    });
}

// Function to perform addition
function add(num1, num2) {
    const result = num1 + num2;
    addToHistory(num1, num2, '+', result);
    return result;
}

// Function to perform subtraction
function subtract(num1, num2) {
    const result = num1 - num2;
    addToHistory(num1, num2, '-', result);
    return result;
}

// Function to perform multiplication
function multiply(num1, num2) {
    const result = num1 * num2;
    addToHistory(num1, num2, '*', result);
    return result;
}

// Function to perform division
function divide(num1, num2) {
    if (num2 === 0) {
        console.log("Error: Division by zero is not allowed.");
        return null;
    }
    const result = num1 / num2;
    addToHistory(num1, num2, '/', result);
    return result;
}

// Function to display calculation history
function displayHistory() {
    if (history.length === 0) {
        console.log("No calculations have been performed yet.");
    } else {
        console.log("Calculation History:");
        history.forEach((entry, index) => {
            console.log(`${index + 1}. ${entry.operand1} ${entry.operator} ${entry.operand2} = ${entry.result}`);
        });
    }
}

// Example usage
console.log("Performing some calculations...");
console.log("5 + 3 =", add(5, 3));
console.log("10 - 4 =", subtract(10, 4));
console.log("6 * 7 =", multiply(6, 7));
console.log("20 / 5 =", divide(20, 5));
console.log("Attempting division by zero:");
divide(10, 0);

console.log("\nDisplaying history:");
displayHistory();
