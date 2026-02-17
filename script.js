// // Tab Switch
// const signupTab = document.getElementById("signupTab");
// const signinTab = document.getElementById("signinTab");
// const registerForm = document.getElementById("registerForm");
// const signinForm = document.getElementById("signinForm");
// const switchToSignin = document.getElementById("switchToSignin");
// const switchToSignup = document.getElementById("switchToSignup");

// signupTab.onclick = () => {
//   signupTab.classList.add("active");
//   signinTab.classList.remove("active");
//   registerForm.classList.remove("hidden");
//   signinForm.classList.add("hidden");
// };

// signinTab.onclick = () => {
//   signinTab.classList.add("active");
//   signupTab.classList.remove("active");
//   registerForm.classList.add("hidden");
//   signinForm.classList.remove("hidden");
// };

// switchToSignin.onclick = (e) => {
//   e.preventDefault();
//   signinTab.click();
// };

// switchToSignup.onclick = (e) => {
//   e.preventDefault();
//   signupTab.click();
// };

// // Name Validation
// function validateName() {
//   const name = document.getElementById("name");
//   const nameError = document.getElementById("nameError");
//   const value = name.value.trim();

//   if (value === "") {
//     nameError.innerText = "Please fill this field";
//     name.classList.add("error-border");
//     return false;
//   }
//   if (!/^[A-Za-z\s]+$/.test(value)) {
//     nameError.innerText = "Name should only contain letters.";
//     name.classList.add("error-border");
//     return false;
//   }

//   nameError.innerText = "";
//   name.classList.remove("error-border");
//   return true;
// }

// // Email Validation
// function validateEmail(id, errorId) {
//   const email = document.getElementById(id);
//   const error = document.getElementById(errorId);
//   const value = email.value.trim();

//   if (value === "") {
//     error.innerText = "Please fill this field";
//     email.classList.add("error-border");
//     return false;
//   }

//   const parts = value.split("@");
//   if (parts.length !== 2 || parts[1].trim() === "") {
//     error.innerText = "Please include a domain after '@'";
//     email.classList.add("error-border");
//     return false;
//   }

//   if (/\d/.test(parts[1])) {
//     error.innerText = "Domain should not contain numbers";
//     email.classList.add("error-border");
//     return false;
//   }

//   const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z]+(\.[a-zA-Z]{2,})+$/;
//   if (!regex.test(value)) {
//     error.innerText = "Invalid email format. Example: abc@example.com";
//     email.classList.add("error-border");
//     return false;
//   }

//   error.innerText = "";
//   email.classList.remove("error-border");
//   return true;
// }

// // Phone Validation
// function validatePhone() {
//   const phone = document.getElementById("phone");
//   const phoneError = document.getElementById("phoneError");
//   const value = phone.value.trim();

//   if (value === "") {
//     phoneError.innerText = "Please fill this field";
//     phone.classList.add("error-border");
//     return false;
//   }

//   if (!/^\d{10}$/.test(value)) {
//     phoneError.innerText = "Phone number must be exactly 10 digits";
//     phone.classList.add("error-border");
//     return false;
//   }

//   phoneError.innerText = "";
//   phone.classList.remove("error-border");
//   return true;
// }

// // Password Validation
// function validatePassword(id, errorId) {
//   const password = document.getElementById(id);
//   const error = document.getElementById(errorId);
//   const value = password.value;

//   if (value.trim() === "") {
//     error.innerText = "Please fill this field";
//     password.classList.add("error-border");
//     return false;
//   }

//   const regex = /^(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{8,}$/;
//   if (!regex.test(value)) {
//     error.innerText = "Min 8 chars, 1 special char, and 1 number required";
//     password.classList.add("error-border");
//     return false;
//   }

//   error.innerText = "";
//   password.classList.remove("error-border");
//   return true;
// }

// // Real-time validation listeners
// document.getElementById("name").addEventListener("input", validateName);
// document
//   .getElementById("email")
//   .addEventListener("input", () => validateEmail("email", "emailError"));
// document.getElementById("phone").addEventListener("input", validatePhone);
// document
//   .getElementById("password")
//   .addEventListener("input", () =>
//     validatePassword("password", "passwordError")
//   );

// document
//   .getElementById("loginEmail")
//   .addEventListener("input", () =>
//     validateEmail("loginEmail", "loginEmailError")
//   );
// document
//   .getElementById("loginPassword")
//   .addEventListener("input", () =>
//     validatePassword("loginPassword", "loginPasswordError")
//   );

// // Handle Register
// function handleRegister(event) {
//   event.preventDefault();

//   const nameValid = validateName();
//   const emailValid = validateEmail("email", "emailError");
//   const phoneValid = validatePhone();
//   const passwordValid = validatePassword("password", "passwordError");

//   const role = document.getElementById("role").value;
//   const terms = document.getElementById("terms").checked;
//   const roleError = document.getElementById("roleError");
//   const termsError = document.getElementById("termsError");

//   let isValid = nameValid && emailValid && phoneValid && passwordValid;

//   if (role === "") {
//     roleError.innerText = "Please select a role.";
//     isValid = false;
//   } else {
//     roleError.innerText = "";
//   }

//   if (!terms) {
//     termsError.innerText = "You must agree to the terms.";
//     isValid = false;
//   } else {
//     termsError.innerText = "";
//   }

//   if (!isValid) return;

//   const user = {
//     name: document.getElementById("name").value.trim(),
//     email: document.getElementById("email").value.trim(),
//     phone: document.getElementById("phone").value.trim(),
//     password: document.getElementById("password").value,
//     role,
//     lastLogin: new Date().toLocaleString(),
//   };

//   const users = JSON.parse(localStorage.getItem("users")) || [];
//   users.push(user);
//   localStorage.setItem("users", JSON.stringify(users));
//   localStorage.setItem("currentUser", JSON.stringify(user));

//   alert("Registration successful! Please log in.");
//   signinTab.click();
// }

// // Handle Login
// signinForm.onsubmit = function (e) {
//   e.preventDefault();

//   const emailValid = validateEmail("loginEmail", "loginEmailError");
//   const passwordValid = validatePassword("loginPassword", "loginPasswordError");

//   if (!emailValid || !passwordValid) return;

//   const email = document.getElementById("loginEmail").value.trim();
//   const password = document.getElementById("loginPassword").value.trim();

//   const users = JSON.parse(localStorage.getItem("users")) || [];
//   const user = users.find((u) => u.email === email && u.password === password);

//   if (user) {
//     localStorage.setItem("currentUser", JSON.stringify(user));
//     alert("Login successful!");
//     window.location.href = "dashboard.html";
//   } else {
//     alert("No matching account found. Please register first.");
//     signupTab.click();
//   }
// };
// function handleLogin(event) {
//   event.preventDefault();

//   const email = document.getElementById("login-email").value;
//   const password = document.getElementById("login-password").value;

//   const users = JSON.parse(localStorage.getItem("users")) || [];

//   const user = users.find((u) => u.email === email && u.password === password);
//   // Access Control
//   // 🔁 Redirect based on role
//   if (user) {
//   const userRole = user.role.toLowerCase();

//   localStorage.setItem("currentUser", JSON.stringify(user));

//   if (userRole === "Admin") {
//     window.location.href = "admin.html";
//   } else {
//     window.location.href = "dashboard.html";
//   }
// } else {
//   alert("No matching account found. Please register first.");
//   signupTab.click();
// }

// }



  // Tab Switch
  const signupTab = document.getElementById("signupTab");
  const signinTab = document.getElementById("signinTab");
  const registerForm = document.getElementById("registerForm");
  const signinForm = document.getElementById("signinForm");
  const switchToSignin = document.getElementById("switchToSignin");
  const switchToSignup = document.getElementById("switchToSignup");

  signupTab.onclick = () => {
    signupTab.classList.add("active");
    signinTab.classList.remove("active");
    registerForm.classList.remove("hidden");
    signinForm.classList.add("hidden");
  };

  signinTab.onclick = () => {
    signinTab.classList.add("active");
    signupTab.classList.remove("active");
    registerForm.classList.add("hidden");
    signinForm.classList.remove("hidden");
  };

  switchToSignin.onclick = (e) => {
    e.preventDefault();
    signinTab.click();
  };

  switchToSignup.onclick = (e) => {
    e.preventDefault();
    signupTab.click();
  };

  // Name Validation
  function validateName() {
    const name = document.getElementById("name");
    const nameError = document.getElementById("nameError");
    const value = name.value.trim();

    if (value === "") {
      nameError.innerText = "Please fill this field";
      name.classList.add("error-border");
      return false;
    }
    if (!/^[A-Za-z\s]+$/.test(value)) {
      nameError.innerText = "Name should only contain letters.";
      name.classList.add("error-border");
      return false;
    }

    nameError.innerText = "";
    name.classList.remove("error-border");
    return true;
  }

  // Email Validation
  function validateEmail(id, errorId) {
    const email = document.getElementById(id);
    const error = document.getElementById(errorId);
    const value = email.value.trim();

    if (value === "") {
      error.innerText = "Please fill this field";
      email.classList.add("error-border");
      return false;
    }

    const parts = value.split("@");
    if (parts.length !== 2 || parts[1].trim() === "") {
      error.innerText = "Please include a domain after '@'";
      email.classList.add("error-border");
      return false;
    }

    if (/\d/.test(parts[1])) {
      error.innerText = "Domain should not contain numbers";
      email.classList.add("error-border");
      return false;
    }

    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z]+(\.[a-zA-Z]{2,})+$/;
    if (!regex.test(value)) {
      error.innerText = "Invalid email format. Example: abc@example.com";
      email.classList.add("error-border");
      return false;
    }

    error.innerText = "";
    email.classList.remove("error-border");
    return true;
  }

  // Phone Validation
  function validatePhone() {
    const phone = document.getElementById("phone");
    const phoneError = document.getElementById("phoneError");
    const value = phone.value.trim();

    if (value === "") {
      phoneError.innerText = "Please fill this field";
      phone.classList.add("error-border");
      return false;
    }

    if (!/^\d{10}$/.test(value)) {
      phoneError.innerText = "Phone number must be exactly 10 digits";
      phone.classList.add("error-border");
      return false;
    }

    phoneError.innerText = "";
    phone.classList.remove("error-border");
    return true;
  }

  // Password Validation
  function validatePassword(id, errorId) {
    const password = document.getElementById(id);
    const error = document.getElementById(errorId);
    const value = password.value;

    if (value.trim() === "") {
      error.innerText = "Please fill this field";
      password.classList.add("error-border");
      return false;
    }

    const regex = /^(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{8,}$/;
    if (!regex.test(value)) {
      error.innerText = "Min 8 chars, 1 special char, and 1 number required";
      password.classList.add("error-border");
      return false;
    }

    error.innerText = "";
    password.classList.remove("error-border");
    return true;
  }

  // Real-time validation
  document.getElementById("name").addEventListener("input", validateName);
  document.getElementById("email").addEventListener("input", () => validateEmail("email", "emailError"));
  document.getElementById("phone").addEventListener("input", validatePhone);
  document.getElementById("password").addEventListener("input", () => validatePassword("password", "passwordError"));
  document.getElementById("loginEmail").addEventListener("input", () => validateEmail("loginEmail", "loginEmailError"));
  document.getElementById("loginPassword").addEventListener("input", () => validatePassword("loginPassword", "loginPasswordError"));

  // Register
  function handleRegister(event) {
    event.preventDefault();

    const nameValid = validateName();
    const emailValid = validateEmail("email", "emailError");
    const phoneValid = validatePhone();
    const passwordValid = validatePassword("password", "passwordError");

    const role = document.getElementById("role").value;
    const terms = document.getElementById("terms").checked;
    const roleError = document.getElementById("roleError");
    const termsError = document.getElementById("termsError");

    let isValid = nameValid && emailValid && phoneValid && passwordValid;

    if (role === "") {
      roleError.innerText = "Please select a role.";
      isValid = false;
    } else {
      roleError.innerText = "";
    }

    if (!terms) {
      termsError.innerText = "You must agree to the terms.";
      isValid = false;
    } else {
      termsError.innerText = "";
    }

    if (!isValid) return;

    const user = {
      name: document.getElementById("name").value.trim(),
      email: document.getElementById("email").value.trim(),
      phone: document.getElementById("phone").value.trim(),
      password: document.getElementById("password").value,
      role: role.toLowerCase(), // Store in lowercase
      lastLogin: new Date().toLocaleString(),
    };

    const users = JSON.parse(localStorage.getItem("users")) || [];
    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(user));

    alert("Registration successful! Please log in.");
    signinTab.click();
  }

  // ✅ Login - only one function
  signinForm.onsubmit = function (e) {
    e.preventDefault();

    const emailValid = validateEmail("loginEmail", "loginEmailError");
    const passwordValid = validatePassword("loginPassword", "loginPasswordError");

    if (!emailValid || !passwordValid) return;

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      localStorage.setItem("currentUser", JSON.stringify(user));
      alert("Login successful!");

      const role = user.role.toLowerCase();

      if (role === "admin") {
        window.location.href = "admin.html";
      } else {
        window.location.href = "dashboard.html";
      }
    } else {
      alert("No matching account found. Please register first.");
      signupTab.click();
    }
  };

