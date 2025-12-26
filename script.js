// Simple JS only for Book Therapy page
// Validates name, email, and date before "booking"

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("therapy-form");
  if (form) {
    form.addEventListener("submit", handleTherapyForm);
  }
});

function handleTherapyForm(e) {
  e.preventDefault(); // stop normal form submit

  const name = document.getElementById("therapy-name").value.trim();
  const email = document.getElementById("therapy-email").value.trim();
  const date = document.getElementById("therapy-date").value;

  const nameErr = document.getElementById("therapy-name-error");
  const emailErr = document.getElementById("therapy-email-error");
  const dateErr = document.getElementById("therapy-date-error");

  // clear old errors
  nameErr.textContent = "";
  emailErr.textContent = "";
  dateErr.textContent = "";

  let isValid = true;

  // similar style to GeeksforGeeks form validation
  if (name === "" || /\d/.test(name)) {
    nameErr.textContent = "Please enter your name properly.";
    isValid = false;
  }

  if (email === "" || !email.includes("@") || !email.includes(".")) {
    emailErr.textContent = "Please enter a valid email address.";
    isValid = false;
  }

  if (date === "") {
    dateErr.textContent = "Please choose a preferred date.";
    isValid = false;
  }

  if (!isValid) {
    return; // errors shown, do not submit
  }

  alert("Therapy session booked successfully! (demo only)");
  e.target.reset();
}
