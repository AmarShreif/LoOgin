const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const passwordInput = document.getElementById("passwordInput");
const registerBtn = document.getElementById("registerBtn");
const msg = document.getElementById("msg");

registerBtn.addEventListener("click", function () {
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  if (name === "" || email === "" || password === "") {
    msg.textContent = "Please fill all fields.";
    msg.style.color = "red";
    return;
  }

  const user = {
    name: name,
    email: email,
    password: password,
  };

  localStorage.setItem("registeredUser", JSON.stringify(user));
  msg.textContent = "Registered successfully ✅";
  msg.style.color = "green";

  setTimeout(() => {
    window.location.href = "index.html";
  }, 1000);
});
