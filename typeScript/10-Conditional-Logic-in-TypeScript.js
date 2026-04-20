"use strict";
// 1. Eligibility
function checkEligibility(attendance) {
    if (attendance >= 75) {
        console.log("Eligible");
        return true;
    }
    else {
        console.log("Not Eligible");
        return false;
    }
}
// 2. Pass / Fail
function passOrFail(score) {
    if (score >= 40) {
        console.log("Pass");
        return true;
    }
    else {
        console.log("Fail");
        return false;
    }
}
// 3. Grade
function assignGrade(score) {
    if (score >= 90)
        return "A";
    else if (score >= 80)
        return "B";
    else if (score >= 70)
        return "C";
    else if (score >= 60)
        return "D";
    else
        return "F";
}
// 4. Feedback
function provideFeedback(grade) {
    switch (grade) {
        case "A":
            console.log("Excellent");
            break;
        case "B":
            console.log("Good job");
            break;
        case "C":
            console.log("Keep improving");
            break;
        case "D":
            console.log("Needs improvement");
            break;
        default:
            console.log("Fail - Work harder");
    }
}
// Main function
function evaluateStudent(attendance, score) {
    if (!checkEligibility(attendance))
        return;
    if (!passOrFail(score))
        return;
    const grade = assignGrade(score);
    console.log("Grade:", grade);
    provideFeedback(grade);
}
// Run
evaluateStudent(80, 85);
