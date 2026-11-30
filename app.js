// STRING
// NUMBERS
// BOOLEAN
// NULL
// NULL
// UNDEFINED
// let someVariable;
//
let someVariable;
let userName = "Valentine"; // 'This would still work'
userName = "SomeName";
const pI = 3.142; // 2345
let isLoggedIn = true; // false
// pI = 12444
let age = null;
let cart = undefined;

let firstName = "Valentine";
let lastName = "Omonya";
// console.log(firstName + " " + lastName)
const combinedName = firstName.concat(" ", lastName);
// console.log(combinedName)
const newValue = `${firstName} ${lastName}`;
// console.log(newValue)
//
const message = "our session starts at 9pm.";
// console.log(message.toUpperCase())
// console.log(message.toLowerCase())
// * &
// pass by ref pass by value
//
let greeting = "Hello world";

// console.log(greeting.slice(3, 8))
// console.log(greeting.substring(3, 8))
// console.log(greeting.slice(-5))
//
let meetingName = "Introduction to Javascript";
// console.log(meetingName.lastIndexOf("a"))
// const updatedMeetingName = meetingName.replace("Javascript", "HTML")
// console.log(meetingName.replaceAll("a", "Javascript"))
const userInput = "  Some information  ";
// console.log(userInput.trim())
// console.log(userInput.trimStart())
// console.log(userInput.trimEnd())
//
let vowels = "AEIOU";
// console.log(vowels.split(''))
let title = "My Project Proposal";
// NOTE: the first argument of padEnd/padStart is the TOTAL length the string
// should reach, NOT how many characters to add.
// title is already 19 characters long, so padding to 4 or 6 changes nothing:
// console.log(title.padEnd(4,"-----"))   // "My Project Proposal" (unchanged)
// console.log(title.padStart(6,"-----")) // "My Project Proposal" (unchanged)
// Use a target longer than the string instead:
// console.log(title.padEnd(30, "-"))     // "My Project Proposal-----------"
// console.log(title.padStart(30, "-"))   // "-----------My Project Proposal"
// console.log(title.repeat(4))
/*
+ = adding
- = substractiong
== comparison
/ = dividing
* = multiplication
* % modulus
* ** exponential
* -- descement
* ++ increment
* +=1 add one
* += 10 add to
*/
let a = 3;
let b = 2;
// console.log(a + b)
// console.log(a - b)
// console.log(a % b)
// console.log(a ** b)
// console.log(--a)
// console.log(++b)
// console.log(b--)
// console.log(b++)

/*
==
===
*/
// console.log("5" === 5)
//  !
// ||
// &&
// <
// >
// <=
// >=
/*
BRING A BOY AND A GIRL  BOY = FALSE, BOTH = TRUE
    boy && girl

BRING A BOY OR A GIRL = BOY => TRUE, GIRL => TRUE, BOTH => TRUE, NONE => FALSE
    boy || girl
    NOTE: in JavaScript, || is still TRUE when BOTH are true (true || true === true).
    "EITHER ONE BUT NOT BOTH" is a different rule called XOR:
    boy !== girl   // BOTH => FALSE, BOY => TRUE, GIRL => TRUE, NONE => FALSE

BRING A BOY NOT A GIRL = GIRL => FALSE, BOY => TRUE
    boy && !girl

BRING NEITHER A BOY NOR A GIRL EITHER=> FALSE BOTH=> FALSE, NONE => TRUE
    !boy && !girl   // same as !(boy || girl)

*/
let num2 = 10;
let num1 = 5;

/*
If
if else
if else if
nested if
*/
const isRegistered = true;
if (!isLoggedIn) {
    location.assign("/login");
}

// if (isRegistered) {
//     console.log("You can print your exam card");
//     //This block on runs when the condition is true
// } else {
//     //Run when the condition is false
//     console.log("You can not print your exam card");
// }
/*
A = 70 - 100
B= 60 - 69
C - 50 -59
D  40 - 49
Fail 0 -39
Markes must be between 0 - 100
marks must be a number
*/

/*
Number("283")
parseInt(4848,10)
parseFloat()
+"489484"
! = =
! =
*/
/*
ALERT
CONFIRM
PROMPT
*/

// let marks = parseInt(prompt("Enter student marks"), 10);
// console.log(marks);
// if (marks !== null && !Number.isNaN(marks)) {
//     if (marks < 0 || marks > 100) {
//         const response = confirm("Invalid marks range do you want to retry");
//         if (response) {
//             marks = parseInt(prompt("Enter student marks"), 10);
//         }
//     } else if (marks >= 70) {
//         alert("A");
//     } else if (marks >= 60) {
//         alert("B");
//     } else if (marks >= 50) {
//         alert("C");
//     } else if (marks >= 40) {
//         alert("D");
//     } else {
//         alert("Fail");
//     }
// } else {
//     alert("Please enter a valid number")
// }
//
//
//
// let month = 4;
// switch (month) {
//     case 3:
//     case 4:
//     case 5:
//         console.log("Spring");
//         break;

//     case 7:
//         console.log("Winter");
//         break;
//     default:
//         console.log("Other session");
// }
// const studentName = "Vinnicent";
// switch (studentName) {
//     case "Claire":
//         console.log("Claire is a software engineering student");
//         break;
//     case "Collins":
//     case "Reign":
//     case "Sam":
//         console.log(studentName, " is a cs student");
//         break;
//     default:
//         console.log("Unknown student");
// }

const isDark = true;
const label = isDark ? "Toggle to light" : "Toggle to dark";

/*
if statements
switch cases
ternary operator
*/
// for

/*
WHILE LOOP -> INCREMENT HAPPENS AFTER CODE RULES,
DO WHILE CONDITION IS CHECKED AFTER CODE HAS RUN
AND FOR LOOP -> CONDIG AND CREAMENT ARE PART OF THE DECLARATION
*/

// for (let i = 0; i < 100; i++) { // i in this is local scope
//     console.log(i + 1, "Cycle");
// }
let counter = 0; // Global scope
// while (counter < 100) {
//     console.log("Counter is at ", counter + 1, "iteration");
//     counter++;
// }
// do {
//     console.log("Do while ounter is at ", counter + 1, "iteration");
//     counter++;
// } while (counter < 100);
/*
.map()
.flatMap()
.forEach()
*/

/*
FUNCTION -> arrow function, named functions, anonymous function, self invoking functions, generator functions, high order functions, callback function

ARRAYS => Adding element, removing elements listing elements getting elements check size

OBJECTS => How to create and interate through objects
*/

/*
CALL THE FUNCTION
functions we've used so far
console.{.log,.error.info,.warning}
alert
prompt
confirm
Parameter => Is what a function expects => Variant, userName, a, b expression
Arguement => Is the actual value you pass to a function
*/

// console.log("The type is ",typeof r)

function greet(personName) {
    console.log("Hello, ", personName);
}
// function add(a, b, c = 0) {
//     return a + b + c;
// }
function add(first, ...numbers) {
    console.log("First Number", first, "Rest", numbers);
    // let total;
    // number.map((number) => {
    //     total += number;
    // });
    // return total
    return numbers.reduce((total, num) => total + num, null);
}
const arrowFunction = (a, b, c = 0) => {};

// ((a, b) => {
//     console.log("Hello world");
// })(a, b);

console.log(add(1, 2, 3, 4, 5, 6, 7));

// const names = [
//     "Valentine",
//     "Vinnie",
//     "Claire",
//     "Faith",
//     "Philip",
//     "Collins",
//     "Rein",
// ];
// for (nm in names) {
//     greet(names[nm]);
// }
// greet("Claire");

// add("Heello", "world");
// something() console.log()

// function* getId() {
//     for (let i = 0; i < 10; i++) {
//         yield i;
//     }
// }
// const genId = getId();
// console.log(genId.next());
// console.log(genId.next());
// console.log(genId.next());
// console.log(genId.next());

let fruits = [
    "mango",
    "banana",
    "orange",
    "watermelon",
    1,
    3,
    3.55,
    { name: "Valentine", age: 69 },
    ["a", "b", "c"],
];
