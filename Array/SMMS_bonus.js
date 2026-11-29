let marks = [75, 45, 90, 32, 60];

// 1. Display all student marks
console.log("Student Marks:");

for (let i = 0; i < marks.length; i++) {
    console.log(marks[i]);
}

// 2. Add a new student's mark
marks.push(85);

// 3. Remove the last student's mark
marks.pop();

// 4. Calculate total marks
let total = 0;

for (let i = 0; i < marks.length; i++) {
    total = total + marks[i];
}

console.log("Total Marks:", total);

// 5. Calculate average marks
let average = total / marks.length;

console.log("Average Marks:", average);

// 6. Find highest mark
let highest = marks[0];

for (let i = 1; i < marks.length; i++) {
    if (marks[i] > highest) {
        highest = marks[i];
    }
}

console.log("Highest Mark:", highest);

// 7. Find lowest mark
let lowest = marks[0];

for (let i = 1; i < marks.length; i++) {
    if (marks[i] < lowest) {
        lowest = marks[i];
    }
}

console.log("Lowest Mark:", lowest);

// 8. Count students who passed
let count = 0;

for (let i = 0; i < marks.length; i++) {
    if (marks[i] >= 40) {
        count++;
    }
}

console.log("Students Passed:", count);

// 9. Display students who passed
console.log("Passed Students:");

for (let i = 0; i < marks.length; i++) {
    if (marks[i] >= 40) {
        console.log(marks[i]);
    }
}

// 10. Display updated array
console.log("Updated Marks:", marks);