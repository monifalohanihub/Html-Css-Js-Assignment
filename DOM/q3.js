function togglePassword() {

    let password = document.getElementById("password");
    let button = document.querySelector("button");

    if (password.type === "password") {
        password.type = "text";
        button.textContent = "Hide Password";
    }
    else {
        password.type = "password";
        button.textContent = "Show Password";
    }
}