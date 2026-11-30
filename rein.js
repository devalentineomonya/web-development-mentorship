import readline from "node:readline";
// const readline =  require("readline"
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

function grade(marks) {
    const marks = Number(answer);
    if (isNaN(marks) || marks > 100) {
        console.log("please eneter marks between 1-100");
    } else if (marks <= 50) {
        console.log("Fail");
    } else {
        console.log("Pass");
    }
    rl.close();
}

rl.question("enter marks (1-100): ", grade);
