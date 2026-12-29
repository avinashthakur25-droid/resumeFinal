// login.js — handles login validation + backend connection + navbar update

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");

  // -------------------- Dynamic Navbar --------------------
  const navLogin = document.querySelector('nav a[href="login.html"]');
  const navSignup = document.querySelector('nav a[href="signup.html"]');

  function updateNavbar() {
    const loggedInUser = localStorage.getItem("loggedInUser");

    if (loggedInUser) {
      // Hide login and signup
      if (navLogin) navLogin.style.display = "none";
      if (navSignup) navSignup.style.display = "none";

      // Show logout button
      let navLogout = document.querySelector('#navLogout');
      if (!navLogout) {
        navLogout = document.createElement("a");
        navLogout.href = "#";
        navLogout.id = "navLogout";
        navLogout.textContent = "Logout";
        navLogout.style.color = "white"; // styling consistent with other nav links
        navLogout.addEventListener("click", () => {
          localStorage.removeItem("loggedInUser");
          alert("✅ Logged out successfully!");
          window.location.reload();
        });
        document.querySelector("nav").appendChild(navLogout);
      }
    }
  }

  updateNavbar();

  // -------------------- Form Submission --------------------
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    // -------------------- Validation --------------------
    if (!email || !password) {
      alert("⚠️ Please enter both email and password.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      alert("❌ Please enter a valid email address.");
      return;
    }

    if (!["localhost", "127.0.0.1"].includes(window.location.hostname)) {
      alert("Sign-in requires a hosted CVCraft backend, which is not included in this static deployment.");
      return;
    }

    // -------------------- Send login request --------------------
    try {
      const response = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json(); // Expect JSON from server

      if (response.ok) {
        // ✅ Store login state
        localStorage.setItem("loggedInUser", email);
        alert("✅ " + data.message);
        window.location.href = "create.html"; // redirect after login
      } else {
        alert("❌ " + data.message); // server error message
      }
    } catch (err) {
      console.error("Error connecting to server:", err);
      alert("❌ Error connecting to server. Please try again later.");
    }
  });
});
