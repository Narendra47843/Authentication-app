const form = document.getElementById("registerForm");

const name = document.getElementById("name");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const showPassword = document.getElementById("showPassword");

showPassword.addEventListener("change", function () {

    if (this.checked) {

        password.type = "text";
        confirmPassword.type = "text";

    } else {

        password.type = "password";
        confirmPassword.type = "password";

    }

});

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const userName = name.value.trim();
    const userEmail = email.value.trim();
    const userPassword = password.value.trim();
    const userConfirmPassword = confirmPassword.value.trim();

    if (
        userName === "" ||
        userEmail === "" ||
        userPassword === "" ||
        userConfirmPassword === ""
    ) {

        alert("Please fill all fields.");
        return;

    }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!emailPattern.test(userEmail)) {

        alert("Invalid Email Address");
        return;

    }

    if (userPassword.length < 8) {

        alert("Password must be at least 8 characters.");
        return;

    }

    if (userPassword !== userConfirmPassword) {

        alert("Passwords do not match.");
        return;

    }

    alert("Registration Successful ✅");
    const user = {

        name: userName,
        email: userEmail,
        password: userPassword

    };

    // Local Storage se users nikalo
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Duplicate Email Check
    const alreadyExists = users.find(function (item) {

        return item.email === userEmail;

    });

    if (alreadyExists) {

        alert("Email already registered.");
        return;

    }

    // Naya user add karo
    users.push(user);

    // Save all users
    localStorage.setItem("users", JSON.stringify(users));
    window.location.href = "index.html";

});