// document.getElementById("resetForm").addEventListener("submit", function (e) {
//   e.preventDefault();

//   const email = document.getElementById("email");
//   const newPassword = document.getElementById("newPassword");
//   const confirmPassword = document.getElementById("confirmPassword");

//   const emailError = document.getElementById("emailError");
//   const newPasswordError = document.getElementById("newPasswordError");
//   const confirmPasswordError = document.getElementById("confirmPasswordError");
//   const successMsg = document.getElementById("successMsg");

//   // Reset messages
//   emailError.textContent = "";
//   newPasswordError.textContent = "";
//   confirmPasswordError.textContent = "";
//   successMsg.textContent = "";

//   let valid = true;

//   const emailValue = email.value.trim();
//   const newPasswordValue = newPassword.value.trim();
//   const confirmPasswordValue = confirmPassword.value.trim();

//   // Email validation
//   const emailParts = emailValue.split("@");
//   if (!emailValue) {
//     emailError.textContent = "Email is required.";
//     valid = false;
//   } else if (emailParts.length !== 2 || /\d/.test(emailParts[1])) {
//     emailError.textContent = "Invalid email domain (no numbers allowed after @).";
//     valid = false;
//   }

//   // Password validation
//   if (!newPasswordValue) {
//     newPasswordError.textContent = "New password is required.";
//     valid = false;
//   }

//   if (!confirmPasswordValue) {
//     confirmPasswordError.textContent = "Confirm your password.";
//     valid = false;
//   } else if (newPasswordValue !== confirmPasswordValue) {
//     confirmPasswordError.textContent = "Passwords do not match.";
//     valid = false;
//   }

//   // If valid, save to localStorage
//   if (valid) {
//     localStorage.setItem("userEmail", emailValue);
//     localStorage.setItem("userPassword", newPasswordValue);
//     successMsg.textContent = "Password updated successfully!";
//   }
// });
//  function recoverPassword() {
//       const email = document.getElementById("fp-email").value.trim();
//       const newPassword = document.getElementById("new-password").value.trim();
//       const confirmPassword = document.getElementById("confirm-password").value.trim();
//       const msg = document.getElementById("fp-msg");

//       if (!email || !newPassword || !confirmPassword) {
//         alert("Please fill all fields.");
//         return;
//       }

//       if (newPassword !== confirmPassword) {
//         alert("Passwords do not match.");
//         return;
//       }

//       let users = JSON.parse(localStorage.getItem("users")) || [];
//       let userIndex = users.findIndex(u => u.email === email);

//       if (userIndex === -1) {
//         alert("Email not found.");
//       } else {
//         users[userIndex].password = newPassword;
//         localStorage.setItem("users", JSON.stringify(users));
//         localStorage.setItem("currentUser", JSON.stringify(users[userIndex]));
//         alert("Password updated successfully!");
//         window.location.href = "login.html";
//       }
//     }
function recoverPassword() {
  const email = document.getElementById("fp-email");
  const newPassword = document.getElementById("new-password");
  const confirmPassword = document.getElementById("confirm-password");

  const emailError = document.getElementById("fp-email-error");
  const newPasswordError = document.getElementById("fp-new-password-error");
  const confirmPasswordError = document.getElementById("fp-confirm-password-error");

  // Clear previous errors
  emailError.textContent = "";
  newPasswordError.textContent = "";
  confirmPasswordError.textContent = "";

  const emailValue = email.value.trim();
  const newPasswordValue = newPassword.value.trim();
  const confirmPasswordValue = confirmPassword.value.trim();

  let valid = true;

  // Email validation: must include '@' and domain part with no numbers
  const emailParts = emailValue.split("@");
  if (!emailValue) {
  emailError.textContent = "Email is required.";
  email.classList.add("error-border");
  valid = false;
} else if (emailParts.length !== 2 || /\d/.test(emailParts[1])) {
  emailError.textContent = "Email domain should not contain numbers.";
  email.classList.add("error-border");
  valid = false;
}



  // Password validation
if (!newPasswordValue) {
  newPasswordError.textContent = "New password is required.";
  newPassword.classList.add("error-border"); // ✅ Corrected this line
  valid = false;
}

 if (!confirmPasswordValue) {
  confirmPasswordError.textContent = "Please confirm your password.";
  confirmPassword.classList.add("error-border");
  valid = false;
} else if (newPasswordValue !== confirmPasswordValue) {
  confirmPasswordError.textContent = "Passwords do not match.";
  confirmPassword.classList.add("error-border"); // ✅ Add this line too
  valid = false;
}

  if (!valid) return;

  // Check and update user
  let users = JSON.parse(localStorage.getItem("users")) || [];
  let userIndex = users.findIndex(u => u.email === emailValue);

  if (userIndex === -1) {
    emailError.textContent = "Email not found.";
  } else {
    users[userIndex].password = newPasswordValue;
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(users[userIndex]));
    alert("Password updated successfully! Redirecting to login...");
    window.location.href = "index.html";
  }
}
