// An assessment program that selects the correct answer for every score.

const studentScore = 41;
const status = studentScore >= 51 ? "passed" : "not passed";
let grade;

if (studentScore >= 90 && studentScore <= 100) {
    grade = "A";
} else if (studentScore >= 80 && studentScore < 89) {
    grade = "B";
} else if (studentScore >= 70 && studentScore < 79) {
    grade = "C";
} else if (studentScore >= 60 && studentScore < 69) {
    grade = "D";
} else if (studentScore >= 51 && studentScore < 59) {
    grade = "E";
} else {
    grade = "F";
}

let message;
switch (grade) {
    case "A":
        message = "Excelent Work.";
        break;
    case "B":
        message = "Great job.";
        break;
    case "C":
        message = "Good effort.";
        break;
    case "D":
        message = "You berely made it.";
        break;
    case "E":
        message = "Minimum passing grade"
        break;
    default:
        message = "Unfortuately, you did not pass";
        break;
}

console.log(`Score: ${studentScore} | Grade: ${grade} | ${message}`);