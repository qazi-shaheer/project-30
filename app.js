console.log("Loop Practice");
let students = ["hassan", "shaheer", "tariq", "kashan", "usman",];
let found = false
for (let i = 0; i < students.length; i++) {
    if (students[i] === "usman") {
        found = true;
    }
}
if (found) {
    console.log("Usman is found.");
} else {
    console.log("Usman is not found.");
}
// second question
let numbers = [20, 30, 40, 50, 60, 70];
let numfound = false;
for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === 40) {
        numfound = true;
        break;
    }
} console.log(numfound);
// third question
let number = [-5, 10, 20, 30, 55, 85, -45, -69,];
for (i = 0; i < number.length; i++) {
    if (number[i] > 0) {
        console.log("Positive" + number[i]);
    }
    else {
        console.log("Negative" + number[i]);
    }
}
// four question
let marks = [25, 30, 40, 50, 55, 65, 75, 85,];
for (let i = 0; i < marks.length; i++) {
    if (marks[i] >= 50) {
        console.log(marks[i] + "  Pass");
    } else {
        console.log(marks[i] + "  Fail");
    }
}
// five question/
for (let i = 10; i >= 1; --i) {
    console.log(i);
}
// six question?
for (let i = 3; i <= 5; i++) {
    for (let j = 1; j <= 3; j++) {
        console.log(i, j);
    }
}
// seven question?
let names = ["Naeem", "Hassan", "Ahmed"];
let subjects = ["HTML", "CSS", "JavaScript"];
for (i = 0; i < names.length; i++) {
    for (j = 0; j < subjects.length; j++) {
        console.log(names[i], subjects[j]);
    }
}
