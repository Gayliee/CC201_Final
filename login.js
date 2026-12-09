/* Change these to your own username and password */
const USERNAME = "admin";
const PASSWORD = "habinatin123";

document.getElementById("loginForm").addEventListener("submit", function(e){
  e.preventDefault();
  const u = document.getElementById("user").value;
  const p = document.getElementById("pass").value;
  if(u === USERNAME && p === PASSWORD){
    window.location.href = "admin.html";   // go to the dashboard
  } else {
    document.getElementById("error").textContent = "Wrong username or password.";
  }
});
