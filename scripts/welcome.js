const loggedIn = localStorage.getItem("loggedIn");
const logOut = document.getElementById("logOut");
const delAcc = document.getElementById("delAcc");

if (loggedIn === "false" || loggedIn === null) {
  window.location.href = "index.html";
} else {

  // --- Log Out Button Handler
  logOut.addEventListener('click', () => {
    alert("You have been logged out.")
    localStorage.setItem("loggedIn", "false");
    window.location.href = "index.html";
    return;
  })

  // --- Delete Account Button Handler
  delAcc.addEventListener('click', () => {
    if (confirm("You're about to permanently delete your account! Would you like to continue?")) {
      alert("Your account has been deleted!");
      localStorage.clear();
      window.location.href = "index.html";
      return;
    } else {
      alert("Account deletion cancelled.");
      return;
    };
  })
}
