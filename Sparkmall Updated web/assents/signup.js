document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("signupForm");
  
    if (form) {  
      form.addEventListener("submit", function (e) {
        e.preventDefault();
  
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();
  
        localStorage.setItem("sparkmallUser", JSON.stringify({
          name: name,
          email: email,
          password: password
        }));
  
        window.location.href = "index.html";
      });
    }
  });