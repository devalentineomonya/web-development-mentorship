function isAdult(age) {
    return age > 17 ? "Adult" : "Minor";
}
function canVote(age) {
    return age > 15 ? "Can vote" : "Wait for one more year";
}

function checkAge(age:number, callback:(a:number)=>{}) {
    // console.log(callback(age));
    console.log(age, callback(age));
}
checkAge(17, "Hello world");
