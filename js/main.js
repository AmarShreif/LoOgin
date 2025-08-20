const loginEmail = document.getElementById("loginEmail");
const loginPassword = document.getElementById("loginPassword");
const loginBtn = document.getElementById("loginBtn");
const loginMsg = document.getElementById("loginMsg");

loginBtn.addEventListener("click", function () {
  const email = loginEmail.value.trim();
  const password = loginPassword.value.trim();

  if (email === "" || password === "") {
    loginMsg.textContent = "Please fill all fields.";
    loginMsg.style.color = "red";
    return;
  }

  const storedUser = JSON.parse(localStorage.getItem("registeredUser"));

  if (!storedUser) {
    loginMsg.textContent = "No registered user found. Please Sign Up first.";
    loginMsg.style.color = "red";
    return;
  }

  // if (email === storedUser.email && password === storedUser.password) {
  //   loginMsg.textContent = "Login successful ✅";
  //   loginMsg.style.color = "green";

  //   // ممكن تحوّله لصفحة تانية بعد تسجيل الدخول
  //   setTimeout(() => {
  //     window.location.href = "home.html"; // حط أي صفحة رئيسية عندك
  //   }, 1000);
  // }
  if (email === storedUser.email && password === storedUser.password) {
    loginMsg.textContent = "Login successful ✅";
    loginMsg.style.color = "green";

    // ✅ نحفظ اسم المستخدم عشان نعرضه بعدين في home.html
    localStorage.setItem("loggedInUserName", storedUser.name);

    // نوديه للصفحة التالية
    setTimeout(() => {
      window.location.href = "welcome.html";
    }, 1000);
  } else {
    loginMsg.textContent = "Invalid email or password.";
    loginMsg.style.color = "red";
  }
});
