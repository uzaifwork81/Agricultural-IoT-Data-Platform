// Both pages use the same JavaScript file.

// Change password visibility when the Show/Hide button is clicked.
document.querySelectorAll(".password-toggle").forEach(function (button) {
  button.addEventListener("click", function () {
    const input = document.getElementById(button.dataset.target);
    const hidden = input.type === "password";
    input.type = hidden ? "text" : "password";
    button.textContent = hidden ? "Hide" : "Show";
    button.setAttribute("aria-pressed", String(hidden));
    button.setAttribute("aria-label", (hidden ? "Hide" : "Show") +
      (input.id === "confirmPassword" ? " confirmation password" : " password"));
  });
});

// Display a message beside an invalid field.
function validateField(id, errorMessage) {
  const field = document.getElementById(id);
  document.getElementById(id + "-error").textContent = errorMessage;
  field.setAttribute("aria-invalid", String(Boolean(errorMessage)));
  return errorMessage === "";
}

function validEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

const form = document.querySelector("form");
form.addEventListener("submit", function (event) {
  event.preventDefault(); // No backend is connected yet.
  const signup = form.id === "signupForm";
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  let errors = [];
  if (signup) {
    const name = document.getElementById("fullName").value.trim();
    errors.push(validateField("fullName", name.length >= 2 ? "" : "Enter your full name."));
  }
  errors.push(validateField("email", validEmail(email) ? "" : "Enter a valid email address."));
  if (signup) {
    const phone = document.getElementById("phone").value.trim();
    errors.push(validateField("phone", !phone || /^\+?[\d\s()-]{7,18}$/.test(phone) && phone.replace(/\D/g, "").length >= 7 ? "" : "Enter a valid phone number."));
  }
  errors.push(validateField("password", password.length >= 8 ? "" : "Enter at least 8 characters."));
  if (signup) {
    const confirm = document.getElementById("confirmPassword").value;
    errors.push(validateField("confirmPassword", confirm && confirm === password ? "" : "Passwords do not match."));
  }

  const message = form.querySelector(".form-message");
  const valid = errors.every(Boolean);
  message.classList.toggle("invalid", !valid);
  if (!valid) {
    message.textContent = "Please correct the highlighted fields.";
    form.querySelector('[aria-invalid="true"]').focus();
    return;
  }
  message.textContent = signup
    ? "Signup details are valid. Account creation requires a backend."
    : "Login details are valid. Authentication requires a backend.";
});
