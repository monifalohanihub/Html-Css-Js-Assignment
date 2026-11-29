// Function to Add Student
function addStudent() {

    // 1. Get input values
    let name = document.getElementById("name").value.trim();

    let roll = document.getElementById("roll").value.trim();

    let section = document.getElementById("section").value.trim();

    let age = Number(document.getElementById("age").value);

    let address = document.getElementById("address").value.trim();

    let phone = document.getElementById("phone").value.trim();

    let message = document.getElementById("message");

    // 2. Check empty fields
    if (name === "" || roll === "" || section === "" ||
        document.getElementById("age").value === "" ||
        address === "" || phone === "") {

        message.textContent = "Please fill all fields.";
        return;
    }

    // 3. Validate age
    if (age <= 0) {

        message.textContent = "Age must be greater than 0.";
        return;
    }

    // 4. Create a table row
    let row = document.createElement("tr");

    // 5. Create table cells
    let rollCell = document.createElement("td");
    let nameCell = document.createElement("td");
    let sectionCell = document.createElement("td");
    let ageCell = document.createElement("td");
    let addressCell = document.createElement("td");
    let phoneCell = document.createElement("td");
    let actionCell = document.createElement("td");

    // 6. Add student information
    rollCell.textContent = roll;
    nameCell.textContent = name;
    sectionCell.textContent = section;
    ageCell.textContent = age;
    addressCell.textContent = address;
    phoneCell.textContent = phone;

    // 7. Create Delete button
    let deleteButton = document.createElement("button");

    deleteButton.textContent = "Delete";

    deleteButton.onclick = function() {
        row.remove();
    };

    actionCell.appendChild(deleteButton);

    // 8. Add cells to the row
    row.appendChild(rollCell);
    row.appendChild(nameCell);
    row.appendChild(sectionCell);
    row.appendChild(ageCell);
    row.appendChild(addressCell);
    row.appendChild(phoneCell);
    row.appendChild(actionCell);

    // 9. Add row to the table
    document.getElementById("studentTable").appendChild(row);

    // 10. Display success message
    message.textContent = "Student added successfully!";

    // Clear form after adding
    clearForm();
}

// Function to Clear Form
function clearForm() {

    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
    document.getElementById("section").value = "";
    document.getElementById("age").value = "";
    document.getElementById("address").value = "";
    document.getElementById("phone").value = "";
}