document.querySelector("video").playbackRate = 0.7;

const logInForm = document.getElementById("logInForm");
const signUpForm = document.getElementById("signUpForm");
const signUpInstead = document.getElementById("signUpInstead");
const logInInstead = document.getElementById("logInInstead");




signUpForm.style.display = "none";

signUpInstead.addEventListener('click', () => {
  logInForm.style.display = "none";
  signUpForm.style.display = "flex";

  logInForm.reset();
});

logInInstead.addEventListener('click', () => {
  signUpForm.style.display = "none";
  logInForm.style.display = "flex";

  signUpForm.reset();
});


// --- Username Validation Function
function isValidUsername(username) {
  const regex = /^[a-zA-Z0-9_]{3,}$/;
  return regex.test(username);
}


// --- Password Validation Function
function isValidPassword(password) {
  const regex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/;
  return regex.test(password);
}


// --- Login Form Handler
logInForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const logInUsername = document.getElementById("logInUsername").value.trim();
  const logInPassword = document.getElementById("logInPassword").value.trim();
  const username = localStorage.getItem("username");
  const password = localStorage.getItem("password");

  if (username && password) {
    if (username === logInUsername && password === logInPassword) {
      alert("Login Successful!");
      logInForm.reset();
      localStorage.setItem("loggedIn", "true");
      window.location.href = "welcome.html";
      return;    
    } else {
      alert("Incorrect Username or Password!!! Please try again.");
      return;
    }
  } else {
    alert("Oops, you don't have an account yet. Please create an account first.");
    logInForm.reset();
    logInForm.style.display = "none";
    signUpForm.style.display = "flex";
    return;
  }
});



// --- Sign Up Form Handler
signUpForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const signUpUsername = document.getElementById("signUpUsername").value.trim();
  const signUpPassword = document.getElementById("signUpPassword").value.trim();

  if (!isValidUsername(signUpUsername)) {
    alert("Username needs to be at least 3 characters long and may only contain letters, numbers, and underscores. No spaces or special characters are allowed.");
    return;
  }

  if (!isValidPassword(signUpPassword)) {
    alert("Password must be at least 8 characters long, include at least one uppercase letter, one number, and one special character.");
    return;
  }

  alert("Your account has been created successfully! You can now Log In using your account details.");

  localStorage.setItem("username", signUpUsername);
  localStorage.setItem("password", signUpPassword);

  signUpForm.reset();
  signUpForm.style.display = "none";
  logInForm.style.display = "flex";
});

