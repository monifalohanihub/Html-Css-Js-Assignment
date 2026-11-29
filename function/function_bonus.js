// 1. Get Student Name
function getStudentName() {
    let name = prompt("Enter student name:");
    return name;
}

// 2. Get Marks of Three Subjects
function getMarks() {

    let mark1 = Number(prompt("Enter marks for Subject 1:"));
    let mark2 = Number(prompt("Enter marks for Subject 2:"));
    let mark3 = Number(prompt("Enter marks for Subject 3:"));

    return [mark1, mark2, mark3];
}

// 3. Calculate Total Marks
function calculateTotal(mark1, mark2, mark3) {

    let total = mark1 + mark2 + mark3;

    return total;
}

// 4. Calculate Percentage
function calculatePercentage(total) {

    let percentage = (total / 300) * 100;

    return percentage;
}

// 5. Calculate Grade
function calculateGrade(percentage) {

    if (percentage < 0 || percentage > 100) {
        return "Invalid";
    }
    else if (percentage >= 90) {
        return "A+";
    }
    else if (percentage >= 80) {
        return "A";
    }
    else if (percentage >= 70) {
        return "B";
    }
    else if (percentage >= 60) {
        return "C";
    }
    else if (percentage >= 50) {
        return "D";
    }
    else {
        return "F";
    }
}

// 6. Check Pass or Fail
function checkResult(mark1, mark2, mark3) {

    if (mark1 >= 40 && mark2 >= 40 && mark3 >= 40) {
        return "PASS";
    }
    else {
        return "FAIL";
    }
}

// 7. Display Student Result
function displayResult() {

    let name = getStudentName();

    let marks = getMarks();

    let total = calculateTotal(marks[0], marks[1], marks[2]);

    let percentage = calculatePercentage(total);

    let grade = calculateGrade(percentage);

    let result = checkResult(marks[0], marks[1], marks[2]);

    console.log("Student Name:", name);

    console.log("Subject 1:", marks[0]);

    console.log("Subject 2:", marks[1]);

    console.log("Subject 3:", marks[2]);

    console.log("Total Marks:", total);

    console.log("Percentage:", percentage.toFixed(2) + "%");

    console.log("Grade:", grade);

    console.log("Result:", result);
}

// Call the main function
displayResult();