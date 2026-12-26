const form = document.getElementById("signupForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const successMsg = document.getElementById("successMsg");

let isEmailValid = false;
let isPasswordValid = false;

// Email validation onChange / onInput
function validateEmail() {
  const email = emailInput.value.trim();

  if (email.length > 3 && email.includes("@") && email.includes(".")) {
    isEmailValid = true;
    emailError.style.display = "none";
  } else {
    isEmailValid = false;
    emailError.style.display = "block";
  }

  checkAllValid();
}

// Password validation onChange / onInput
function validatePassword() {
  const password = passwordInput.value;

  if (password.length > 8) {
    isPasswordValid = true;
    passwordError.style.display = "none";
  } else {
    isPasswordValid = false;
    passwordError.style.display = "block";
  }

  checkAllValid();
}

// Check if both fields pass validation
function checkAllValid() {
  if (isEmailValid && isPasswordValid) {
    successMsg.textContent = "All good to go!";
    successMsg.style.display = "block";
  } else {
    successMsg.textContent = "";
    successMsg.style.display = "none";
  }
}

// Handle form submission
form.addEventListener("submit", function (event) {
  event.preventDefault();

  // Trigger validation once in case user clicks Submit immediately
  validateEmail();
  validatePassword();

  if (isEmailValid && isPasswordValid) {
    const userConfirmed = confirm("Are you sure you want to sign up?");

    if (userConfirmed) {
      alert("Successful signup!");
      form.reset();
      resetState();
    } else {
      // Clear all input values and reload/redirect to the same page
      form.reset();
      resetState();
      window.location.href = window.location.href;
    }
  }
});

// Helper to reset validation flags and UI messages
function resetState() {
  isEmailValid = false;
  isPasswordValid = false;
  emailError.style.display = "block";
  passwordError.style.display = "block";
  successMsg.style.display = "none";
}