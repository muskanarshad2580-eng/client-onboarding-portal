const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const formMessage = document.getElementById("formMessage");
const togglePassword = document.getElementById("togglePassword");

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError(input, errorElement, message) {
  const formGroup = input.closest(".form-group");

  formGroup.classList.add("error");
  errorElement.textContent = message;
}

function clearError(input, errorElement) {
  const formGroup = input.closest(".form-group");

  formGroup.classList.remove("error");
  errorElement.textContent = "";
}

function resetFormMessage() {
  formMessage.className = "form-alert";
  formMessage.textContent = "";
}

togglePassword.addEventListener("click", function () {
  const passwordIsVisible = passwordInput.type === "text";

  passwordInput.type = passwordIsVisible ? "password" : "text";
  togglePassword.textContent = passwordIsVisible ? "Show" : "Hide";
  togglePassword.setAttribute(
    "aria-label",
    passwordIsVisible ? "Show password" : "Hide password"
  );
});

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();
  let formIsValid = true;

  resetFormMessage();
  clearError(emailInput, emailError);
  clearError(passwordInput, passwordError);

  if (email === "") {
    showError(emailInput, emailError, "Please enter your email address.");
    formIsValid = false;
  } else if (!isValidEmail(email)) {
    showError(emailInput, emailError, "Please enter a valid email address.");
    formIsValid = false;
  }

  if (password === "") {
    showError(passwordInput, passwordError, "Please enter your password.");
    formIsValid = false;
  }

  if (formIsValid) {
    resetFormMessage();
  }
});

emailInput.addEventListener("input", function () {
  clearError(emailInput, emailError);
  resetFormMessage();
});

passwordInput.addEventListener("input", function () {
  clearError(passwordInput, passwordError);
  resetFormMessage();
});