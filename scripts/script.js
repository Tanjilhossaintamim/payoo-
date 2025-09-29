const submitBtn = document.getElementById("btn");
const form = document.getElementById("form");
const mobileNumber = document.getElementById("mobileNumber");
const password = document.getElementById("password");

// number && password
const phnNumber = "01941758333";
const pass = "8333";
// prevent form from submitting
form.addEventListener("submit", (e) => {
  e.preventDefault();
});
submitBtn.addEventListener("click", Print);
function Print() {
  if (mobileNumber.value === "") {
    alert("Please enter a mobile number");
    return;
  }
  if (password.value === "") {
    alert("Please enter a password");
    return;
  }

  if (mobileNumber.value !== phnNumber || password.value !== pass) {
    alert("Wrong Credential!");
    return;
  }
  mobileNumber.value = "";
  password.value = "";
  window.location = "/home.html";
  alert("Login Successfully!");
}
