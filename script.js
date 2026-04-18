/*
Signup Form Validation
Purpose: Validate all fields before submission
Author: Your Name
Date: 2026
*/

function validateForm() {

    // =========================
    // CLEAR ALL ERRORS
    // =========================
    document.getElementById("nameError").innerHTML = "";
    document.getElementById("birthError").innerHTML = "";
    document.getElementById("sexError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("userError").innerHTML = "";
    document.getElementById("passError").innerHTML = "";
    document.getElementById("confirmError").innerHTML = "";
    document.getElementById("categoryError").innerHTML = "";
    document.getElementById("interestError").innerHTML = "";
    document.getElementById("visitError").innerHTML = "";
    document.getElementById("successMessage").innerHTML = "";

    // Flag to track if form is valid
    let isValid = true;

    // =========================
    // PERSONAL INFORMATION
    // =========================

    // Get and trim name to remove spaces
    let name = document.getElementById("fullName").value.trim();

    // Check if name meets minimum length 
    if (name.length < 2) {
        document.getElementById("nameError").innerHTML =
        "Full name must be at least 2 characters.";
        isValid = false;
    }

    // Get birthdate value
    let birthdate = document.getElementById("birthdate").value;

    // Get birthdate value 
    if (birthdate === "") {
        document.getElementById("birthError").innerHTML =
        "Birthdate is required.";
        isValid = false;
    } else {
        // Calculate exact age based on current date       
        let today = new Date();
        let birth = new Date(birthdate);
        let age = today.getFullYear() - birth.getFullYear();
        let m = today.getMonth() - birth.getMonth();

        // Adjust age if birthday hasn't happened yet this year
        if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
            age--;
        }
        // Check minimum age requirement
        if (age < 13) {
            document.getElementById("birthError").innerHTML =
            "You must be at least 13 years old.";
            isValid = false;
        }
    }

    // Radio buttons (sex)
    let sex = document.getElementsByName("sex");
    let sexChecked = false; // Flag to check if one is selected
    for (let i = 0; i < sex.length; i++) {
        if (sex[i].checked) {
            sexChecked = true;
        }
    }
    // If none selected, show error
    if (!sexChecked) {
        document.getElementById("sexError").innerHTML =
        "Please select your sex.";
        isValid = false;
    }

    // Get email value and remove spaces
    let email = document.getElementById("email").value.trim();

    // Basic email validation check
    if (email === "" || !email.includes("@") || !email.includes(".")) {
        document.getElementById("emailError").innerHTML =
        "Enter a valid email address.";
        isValid = false;
    }

    // =========================
    // ACCOUNT DETAILS
    // =========================

    // Get username
    let username = document.getElementById("username").value;

    // Regex pattern: only letters and numbers allowed
    let usernamePattern = /^[a-zA-Z0-9]+$/;

    // Check username length
    if (username.length < 8 || username.length > 20) {
        document.getElementById("userError").innerHTML =
        "Username must be 8–20 characters long.<br>";
        isValid = false;
    }

    // Check allowed characters using regex
    if (!usernamePattern.test(username)) {
        document.getElementById("userError").innerHTML +=
        "<br>Username can only contain letters and numbers.";
        isValid = false;
    }

    // Get password value
    let password = document.getElementById("password").value;
    
    // Check minimum length
    if (password.length < 10) {
        document.getElementById("passError").innerHTML =
        "Password must be at least 10 characters.";
        isValid = false;
    }

    // Check for uppercase letter
    if (!/[A-Z]/.test(password)) {
        document.getElementById("passError").innerHTML +=
        "<br>Must include at least one uppercase letter.";
        isValid = false;
    }

    // Check for lowercase letter
    if (!/[a-z]/.test(password)) {
        document.getElementById("passError").innerHTML +=
        "<br>Must include at least one lowercase letter.";
        isValid = false;
    }
    
    // Check for number
    if (!/[0-9]/.test(password)) {
        document.getElementById("passError").innerHTML +=
        "<br>Must include at least one number.";
        isValid = false;
    }

    // Get confirm password value
    let confirm = document.getElementById("confirmPassword").value;

    // Check if passwords match
    if (confirm !== password) {
        document.getElementById("confirmError").innerHTML =
        "Passwords must match exactly.";
        isValid = false;
    }

    // =========================
    // ADVOCACY QUESTIONS
    // =========================

    // Check dropdown selection
    let category = document.getElementById("category").value;
    if (category === "") {
        document.getElementById("categoryError").innerHTML =
        "Please choose an issue.";
        isValid = false;
    }

    // Checkbox loop
    let interests = document.getElementsByName("interest");
    let interestChecked = false; // Flag to track if at least one is checked

    // Loop through checkboxes
    for (let i = 0; i < interests.length; i++) {
        if (interests[i].checked) {
            interestChecked = true;
        }
    }
     // Show error if none selected
    if (!interestChecked) {
        document.getElementById("interestError").innerHTML =
        "Select at least one way to help.";
        isValid = false;
    }

    // Radio loop
    let visit = document.getElementsByName("visit");
    let visitChecked = false;
    for (let i = 0; i < visit.length; i++) {
        if (visit[i].checked) {
            visitChecked = true;
        }
    }
    // Show error if none selected
    if (!visitChecked) {
        document.getElementById("visitError").innerHTML =
        "Please select how often you participate.";
        isValid = false;
    }

    // =========================
    // SUCCESS MESSAGE
    // =========================

    // Only show success if all validations passed
    if (isValid) {
        document.getElementById("successMessage").innerHTML =
        "Signup successful! Thank you for supporting the No Poverty advocacy.";
    }

    return isValid;
}