let student = {
    name: "Ram",
    rollNumber: 101,
    section: "A",
    age: 20,
    marks: 75,
    address: "Kathmandu"
};

// 1. Display all student details
console.log("Student Details:", student);

// 2. Add phone number
student.phoneNumber = prompt("Enter phone number:");

// 3. Update address
student.address = prompt("Enter new address:");

// 4. Update marks
student.marks = Number(prompt("Enter updated marks:"));

// 5. Check pass or fail
if (student.marks >= 40) {
    console.log("Student Passed");
} else {
    console.log("Student Failed");
}

// 6. Add college property
student.college = "PCPS";

// 7. Delete age property
delete student.age;

// 8. Check rollNumber property
if ("rollNumber" in student) {
    console.log("Roll Number property exists");
} else {
    console.log("Roll Number property does not exist");
}

// 9. Display all properties using for...in
console.log("Student Information:");

for (let key in student) {
    console.log(key + ": " + student[key]);
}

// 10. Display final object
console.log("Final Updated Student:", student);