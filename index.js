function validateForm() {
    let isValid = true;

    let firstName = document.getElementById("firstName").value.trim();
    let lastName = document.getElementById("lastName").value.trim();
    let username = document.getElementById("username").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let terms = document.getElementById("terms").checked;

    ["firstNameError","lastNameError","usernameError","phoneError","passwordError","termsError","emailError"].forEach(id => {
        document.getElementById(id).innerText = "";
    });

    let letters = /^[A-Za-z]+$/;
    if (!letters.test(firstName)) {
        document.getElementById("firstNameError").innerText = "First name must contain letters only.";
        isValid = false;
    }
    if (!letters.test(lastName)) {
        document.getElementById("lastNameError").innerText = "Last name must contain letters only.";
        isValid = false;
    }

    if (username.includes(" ")) {
        document.getElementById("usernameError").innerText = "Username should not contain spaces.";
        isValid = false;
    }

    let phoneRegex = /^\+?[0-9]{10,15}$/;
    if (!phoneRegex.test(phone)) {
        document.getElementById("phoneError").innerText = "Invalid phone number.";
        isValid = false;
    }

    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        document.getElementById("emailError").innerText = "Invalid email address.";
        isValid = false;
    }

    if (password.length < 6) {
        document.getElementById("passwordError").innerText = "Password must be at least 6 characters.";
        isValid = false;
    } else if (password !== confirmPassword) {
        document.getElementById("passwordError").innerText = "Passwords do not match.";
        isValid = false;
    }

    if (!terms) {
        document.getElementById("termsError").innerText = "You must agree to the terms.";
        isValid = false;
    }

    return isValid;
}
