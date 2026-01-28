document.addEventListener("DOMContentLoaded", function () {

    const user = localStorage.getItem("sparkmallUser");
    console.log("Storage:", user);
  
    if (!user) {
      alert("No user found, going to signup");
      window.location.href = "signup.html";
      return;
    }
  
    const userData = JSON.parse(user);
    console.log("User Name:", userData.name);
  
    const welcome = document.getElementById("welcomeUser");
  
    if (welcome) {
      welcome.textContent = "Hi, " + userData.name;
    } else {
      console.log("welcomeUser element NOT found");
    }
  
  });
