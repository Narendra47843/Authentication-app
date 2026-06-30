// ==========================
// Select Elements
// ==========================

const form = document.getElementById("loginForm");
const email = document.getElementById("email");
const password = document.getElementById("password");
const showPassword = document.getElementById("showPassword");

// ==========================
// Show / Hide Password
// ==========================

showPassword.addEventListener("change", function () {

    if (this.checked) {
        password.type = "text";
    } else {
        password.type = "password";
    }

});

// ==========================
// Login
// ==========================

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const emailValue = email.value.trim();
    const passwordValue = password.value.trim();

    // Empty Fields
    if (emailValue === "" || passwordValue === "") {
        alert("Please fill all fields.");
        return;
    }

    // Email Validation
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!emailPattern.test(emailValue)) {
        alert("Invalid Email Address");
        return;
    }

    // Local Storage se users nikalo
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Email aur Password match karo
    const loggedInUser = users.find(function (user) {

        return (
            user.email === emailValue &&
            user.password === passwordValue
        );

    });

    if (loggedInUser) {

        alert("Login Successful ✅");

        // Dashboard ke liye current user save karo
        localStorage.setItem(
            "loggedInUser",
            JSON.stringify(loggedInUser)
        );

        // Dashboard par jao
        window.location.href = "dashboard.html";

    } else {

        alert("Invalid Email or Password");

    }

});