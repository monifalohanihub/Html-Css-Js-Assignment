let student = {
    name: "Ram",
    age: 20,
    section: "A",
    address: "Kathmandu"
};

let newAddress = prompt("Enter new address:");

student.address = newAddress;

console.log("Updated Student:", student);