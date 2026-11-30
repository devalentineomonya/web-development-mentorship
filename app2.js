import readline from "node:readline";
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});
rl.question("Enter marks (1-100)", (answer) => {
    const marks = Number(answer);
    if (isNaN(marks) || marks > 100) {
        console.log("Please enter marks between 1-100");
    } else if (marks < 50) {
        console.log("Fail");
    } else {
        console.log("Pass");
    }
    rl.close();
});
