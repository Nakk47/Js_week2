// 1: Function with Parameters and Return Value
// TODO:
// 1. Create a function called addNumbers that takes two numbers
// 2. Return the sum of those two numbers
// 3. Call the function with any numbers and print the result
function addNumbers(a,b){
    return a+b;
}
let sum=addNumbers(4,5);
console.log(sum);
// 2: Function without Parameters but with Return Value
// TODO:
// 1. Create a function called getRandomNumber that returns a random number between 1 and 10
// 2. Print the returned number
// 3: Function with Parameters and No Return Value
function getRandomNumber() {
    return Math.floor(Math.random() * 10) + 1; 
}

let number = getRandomNumber();
console.log("Random number:", number);
function greet(name) {
    console.log("Hello, " + name  );
}
greet("Nak");
// TODO:
// 1. Create a function called greetUser that takes a name as a parameter
// 2. Print "Hello, <name>!"
// 3. Call the function with any name
function greetUser(name) {
    console.log("Hello, " + name  );
}
greetUser("Nak");
greetUser("Inn");
// 4: Function that Calculates and Returns an Average
// TODO:
// 1. Create a function called calculateAverage that takes an array of numbers
// 2. Calculate the average and return it
// 3. Call the function with an array of numbers and print the result
function calculateAverage(numbers) {
    let sum = 0;
    for (let num of numbers) {
        sum += num;
    }
    return sum / numbers.length;
}
let result = calculateAverage([10, 20, 30, 10, 5]);
console.log("Average:", result);
// 5: Function with Default Parameters
// TODO:
// 1. Create a function called multiply that takes two numbers
// 2. If the second number is not provided, it should default to 2
// 3. Return the multiplication result
// 4. Call the function twice: once with two numbers and once with one number
function multiply(a, b = 2) {
    return a * b;
}
console.log(multiply(5, 3));
console.log(multiply(5));
