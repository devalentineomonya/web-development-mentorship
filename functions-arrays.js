/*
QUESTION: Student Roster & Marks Helper (Functions & Creating Arrays)
Complete every TODO below, then run: node functions-arrays.js
Label each output, e.g. console.log("Task 1:", ...)
*/

// TASK 1: Creating Arrays
// a) Create an array called `students` containing at least 5 student names (strings).
// b) Create a mixed array called `studentProfile` containing:
//    - a name (string)
//    - an age (number)
//    - isEnrolled (boolean)
//    - a nested array of 3 skills (e.g. ["HTML", "CSS", "JS"])
// Print both arrays and print the total number of students using `.length`.
// TODO

// TASK 2: Named Function (Parameters vs Arguments)
// Write a named function `greetStudent(personName)` that prints:
// "Hello, <personName>! Welcome to the session."
// Call it twice: once with a string literal argument, and once with the first item from `students`.
// TODO

// TASK 3: Default Parameters & Return Values
// Write a function `calculateTotal(price, quantity = 1)` that RETURNS `price * quantity`.
// Call it once with both arguments (e.g. 500, 3) and once with only `price` (e.g. 500).
// Log both returned results.
// TODO

// TASK 4: Arrow Function
// Write an arrow function `checkPass(marks)` that returns "Pass" if marks is 50 or above,
// and "Fail" otherwise.
// Test it with 72 and 35 and log the results.
// TODO

// TASK 5: Rest Parameters (...)
// Write a function `sumAll(first, ...numbers)` that:
// - logs `first` and `numbers`
// - returns the total of `first` plus all items in `numbers`.
// Call `sumAll(10, 20, 30, 40)` and log the result.
// TODO

// TASK 6: Iterating Over an Array with a Function
// Use a `for` loop (or `for...of`) to loop through `students` and call `greetStudent`
// for every student in the array.
// TODO

// TASK 7: Callback Function
// Write a function `evaluateMarks(marks, callback)` that:
// - checks if `marks` is a valid number between 0 and 100 (if not, log "Please enter marks between 0-100")
// - otherwise calls `callback(marks)` and logs the returned grade/status.
// Test it by passing `checkPass` as the callback with valid and invalid marks.
// TODO

// TASK 8: Self-Invoking Function (IIFE)
// Write a self-invoking arrow function that prints "Functions & Arrays practice ready!"
// TODO

// BONUS: Arrays + Functions Together
// Create an array `scores` with 3 nested pairs of [name, marks], e.g.:
// const scores = [["Claire", 85], ["Rein", 45], ["Collins", 62]];
// Write a function `printReport(scoreList)` that loops through `scoreList`
// and prints "<name>: Pass" or "<name>: Fail" using your `checkPass` function.
// TODO
