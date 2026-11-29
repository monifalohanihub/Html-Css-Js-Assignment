function displayName() {

    let name = document.getElementById("studentName").value;

    document.getElementById("result").textContent =
        "Hello, " + name + "! Welcome to the class.";
}