// 4. Store calculator name using const
const calculatorName = "Smart Calculator";

// 3. Store two input numbers using let
let firstNumber = 20;
let secondNumber = 10;

// 6. Call addition function BEFORE its declaration
const additionResult = add(firstNumber, secondNumber);

// 1. One Function Declaration for addition
function add(a, b) {
  return a + b;
}

// 2. Function Expressions with const for subtraction, multiplication, division
const subtract = function (a, b) {
  return a - b;
};

const multiply = function (a, b) {
  return a * b;
};

const divide = function (a, b) {
  // 9. Handle division by zero
  if (b === 0) {
    return "Cannot divide by zero";
  }
  return a / b;
};

// 7. Call Function Expressions AFTER initialization
// 5. Store at least one result using var
var subtractionResult = subtract(firstNumber, secondNumber);
const multiplicationResult = multiply(firstNumber, secondNumber);
const divisionResult = divide(firstNumber, secondNumber);

// 8. Display all results with clear labels
console.log("Calculator:", calculatorName);
console.log("First Number:", firstNumber);
console.log("Second Number:", secondNumber);
console.log("Addition:", additionResult);
console.log("Subtraction:", subtractionResult);
console.log("Multiplication:", multiplicationResult);
console.log("Division:", divisionResult);