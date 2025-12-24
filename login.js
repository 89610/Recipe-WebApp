// Dummy database (stored once)
if (!localStorage.getItem("user")) {
  localStorage.setItem("user", JSON.stringify({
    username: "admin",
    password: "1234"
  }));
}

function login() {
  let inputUser = document.getElementById("username").value;
  let inputPass = document.getElementById("password").value;

  let storedUser = JSON.parse(localStorage.getItem("user"));

  if (inputUser === storedUser.username &&
      inputPass === storedUser.password) {

    // Save login session
    localStorage.setItem("isLoggedIn", "true");

    // Redirect to Recipe Finder App
    window.location.href = "recipe.html";  
    // Recipe.html

  } else {
    document.getElementById("error").innerText =
        "Invalid Username or Password !";
  }
}
