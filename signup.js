// signup.js

document.getElementById("signupForm").addEventListener("submit", async (e) => {
  e.preventDefault(); // prevent form reload

  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const confirmPassword = document.getElementById("confirmPassword").value.trim();

  if (!username || !email || !password || !confirmPassword) {
    alert("All fields are required!");
    return;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  if (!["localhost", "127.0.0.1"].includes(window.location.hostname)) {
    alert("Sign-up requires a hosted CVCraft backend, which is not included in this static deployment.");
    return;
  }

  try {
    const response = await fetch("http://localhost:3000/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ username, email, password })
    });

    const data = await response.json();
    alert(data.message);

    if (response.ok) {
      window.location.href = "login.html"; // redirect to login after signup
    }

  } catch (err) {
    console.error("Error during signup:", err);
    alert("Signup failed. Check console for details.");
  }
});
