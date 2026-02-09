// Get the inputs
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const submitBtn = document.getElementById("submitBtn");
const errorDiv = document.getElementById("error");

// console.log(emailInput, passwordInput, submitBtn)
const user = {
  id: 1,
  name: "Junaid",
  email: "junaid@gmail.com",
  password: "test123",
};

// Check if user is already logged
let isLoggedIn = localStorage.getItem("isLoggedIn")
console.log("IS LOGGED IN: ", isLoggedIn)

if(isLoggedIn){
 window.location.href = "http://127.0.0.1:5500/dashboard.html";
}




submitBtn.addEventListener("click", (event) => {
  event.preventDefault(); // Refresh Rok dega

  const isEmailVerified = emailInput.value == user.email;
  const isPasswordVerified = passwordInput.value == user.password;

  // Conditions
  if (emailInput.value === "" || passwordInput.value === "") {
    errorDiv.style.display = "block";
    errorDiv.innerText = "Please enter data.";
  } else if (isEmailVerified && isPasswordVerified) {
    localStorage.setItem("isLoggedIn",true )
    window.location.href = "http://127.0.0.1:5500/dashboard.html";



  } else if (!isPasswordVerified && isEmailVerified) {
    errorDiv.style.display = "block";
    errorDiv.innerText = "Password is incorrect.";
  } else {
    errorDiv.style.display = "block";
    errorDiv.innerText = "User not found.";
  }


});
