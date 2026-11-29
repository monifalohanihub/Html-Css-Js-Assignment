let students = ["Ram", "Hari", "Sita", "Gita", "Shyam", "Rita", "Amit", "Nisha"];

let searchName = prompt("Enter student name:");

if (students.includes(searchName)) {
    console.log("Student Found");
} else {
    console.log("Student Not Found");
}