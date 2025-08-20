const userName = localStorage.getItem("loggedInUserName");
const welcomeMsg = document.getElementById("welcomeMsg");
const logoutBtn = document.getElementById("logoutBtn");

if (userName) {
  welcomeMsg.textContent = `Welcome, ${userName}! 👋`;
} else {
  welcomeMsg.textContent = "Unauthorized access. Please login.";
  // ممكن ترجعه لصفحة login لو عايز:
  // window.location.href = "login.html";
}

logoutBtn.addEventListener("click", function () {
  // حذف اسم المستخدم أو أي بيانات مستخدم من localStorage
  localStorage.removeItem("loggedInUserName");

  // تحويل المستخدم إلى صفحة تسجيل الدخول
  window.location.href = "index.html"; // غيّر الاسم لو كانت صفحة اللوجين عندك اسمها مختلف
});
