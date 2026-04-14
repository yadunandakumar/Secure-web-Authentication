// =========================
// ✨ TYPING EFFECT
// =========================
const text = "Initializing Secure Authentication Protocol...";
let index = 0;

function typeEffect() {
  const el = document.querySelector(".typing");
  if (!el) return;

  if (index < text.length) {
    el.innerHTML += text.charAt(index);
    index++;
    setTimeout(typeEffect, 40);
  }
}
typeEffect();

// =========================
// 👁️ TOGGLE PASSWORD
// =========================
function togglePassword() {
  const pass = document.getElementById("password");
  if (!pass) return;
  pass.type = pass.type === "password" ? "text" : "password";
}

// =========================
// 🔔 POPUP
// =========================
function showPopup() {
  const popup = document.getElementById("popup");
  if (!popup) return;

  popup.classList.add("show");
  setTimeout(() => {
    popup.classList.remove("show");
  }, 2000);
}

// =========================
// 🔐 LOGIN
// =========================
function handleLogin() {
  const email = document.querySelector("input[type='email']").value;
  const password = document.getElementById("password").value;

  const users = JSON.parse(localStorage.getItem("users")) || [];

  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    showError("Invalid email or password");
    addActivity("Failed login attempt");
    return;
  }

  showPopup();

  localStorage.setItem("isLoggedIn", "true");
  localStorage.setItem("currentUser", JSON.stringify(user));
  localStorage.setItem("lastLogin", new Date());

  addActivity("User logged in: " + user.email);

  setTimeout(() => {
    window.location.href = "dashboard.html";
  }, 1500);
}

// =========================
// ❌ ERROR MESSAGE
// =========================
function showError(message) {
  const el = document.getElementById("error-msg");
  if (el) el.innerText = message;
}

// =========================
// 🚪 LOGOUT
// =========================
function logout() {
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("currentUser");
  window.location.href = "login.html";
}

// =========================
// 📝 SIGNUP
// =========================
function handleSignup() {
  const name = document.querySelector("input[placeholder='Full Name']").value;
  const email = document.querySelector("input[type='email']").value;
  const password = document.getElementById("password").value;

  if (password.length < 6) {
  showError("Password must be at least 6 characters");
  return;
}
  if (!name || !email || !password) {
    showError("Please fill all fields");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  const exists = users.find(u => u.email === email);
  if (exists) {
    showError("User already exists");
    return;
  }

  users.push({ name, email, password });
  localStorage.setItem("users", JSON.stringify(users));

  addActivity("New user signed up");

  alert("Account created successfully!");
  window.location.href = "login.html";
}

// =========================
// 📊 MAIN DASHBOARD LOGIC
// =========================
document.addEventListener("DOMContentLoaded", () => {
  //admin check
  const table = document.getElementById("user-table");

if (table) {
  const users = JSON.parse(localStorage.getItem("users")) || [];

  users.forEach(user => {
    const row = document.createElement("tr");

    row.innerHTML = `
  <td>${user.name}</td>
  <td>${user.email}</td>
  <td><button onclick="deleteUser('${user.email}')">Delete</button></td>
`;

    table.appendChild(row);
  });
}

  //Search functionality
  const search = document.getElementById("search");

if (search) {
  search.addEventListener("input", () => {
    const value = search.value.toLowerCase();
    const rows = document.querySelectorAll("#user-table tr");

    rows.forEach(row => {
      row.style.display = row.innerText.toLowerCase().includes(value)
        ? ""
        : "none";
    });
  });
}


  // 🔐 USER
  const user = JSON.parse(localStorage.getItem("currentUser"));
  const welcomeEl = document.getElementById("welcome-text");
  if (user && welcomeEl) {
    welcomeEl.innerText = "Welcome, " + user.name + " 👋";
  }

  // ⏱ SESSION
  const sessionEl = document.getElementById("session-info");
  if (sessionEl) {
    sessionEl.innerText =
      "Session started at: " + new Date().toLocaleTimeString();
  }

  // 📅 LAST LOGIN
  const lastLogin = localStorage.getItem("lastLogin");
  const dashboard = document.querySelector(".dashboard");
  if (lastLogin && dashboard) {
    const p = document.createElement("p");
    p.innerText = "Last login: " + new Date(lastLogin).toLocaleString();
    dashboard.appendChild(p);
  }

  // 📊 STATS
  if (document.getElementById("active-users")) {
    document.getElementById("active-users").innerText =
      Math.floor(Math.random() * 2000) + 500;

    document.getElementById("failed-logins").innerText =
      Math.floor(Math.random() * 50);

    document.getElementById("alerts").innerText =
      Math.floor(Math.random() * 10);
  }

  // 📜 ACTIVITY LOG
  const activityList = document.getElementById("activity-list");
  if (activityList) {
    const activities = JSON.parse(localStorage.getItem("activities")) || [];

    activities.slice(0, 5).forEach(act => {
      const li = document.createElement("li");
      li.innerText = act.message + " (" + act.time + ")";
      activityList.appendChild(li);
    });
  }

  // 📊 CHARTS
  const canvas1 = document.getElementById("usersChart");
  if (canvas1 && typeof Chart !== "undefined") {
    const ctx1 = canvas1.getContext("2d");

    new Chart(ctx1, {
      type: "bar",
      data: {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
        datasets: [{
          label: "Active Users",
          data: Array.from({ length: 6 }, () => Math.floor(Math.random() * 200)),
          backgroundColor: "rgba(59,130,246,0.8)",
          borderRadius: 10
        }]
      }
    });
  }

  const canvas2 = document.getElementById("loginChart");
  if (canvas2 && typeof Chart !== "undefined") {
    const ctx2 = canvas2.getContext("2d");

    new Chart(ctx2, {
      type: "line",
      data: {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
        datasets: [{
          label: "Login Activity",
          data: Array.from({ length: 6 }, () => Math.floor(Math.random() * 50)),
          borderColor: "#8b5cf6",
          backgroundColor: "rgba(139,92,246,0.2)",
          fill: true,
          tension: 0.4
        }]
      }
    });
  }

});
function deleteUser(email) {
  let users = JSON.parse(localStorage.getItem("users")) || [];

  users = users.filter(u => u.email !== email);

  localStorage.setItem("users", JSON.stringify(users));

  location.reload();
}


// =========================
// 📦 ACTIVITY STORAGE
// =========================
function addActivity(message) {
  let activities = JSON.parse(localStorage.getItem("activities")) || [];

  activities.unshift({
    message,
    time: new Date().toLocaleString()
  });

  localStorage.setItem("activities", JSON.stringify(activities));
}

const passwordInput = document.getElementById("password");

if (passwordInput) {
  passwordInput.addEventListener("input", () => {
    const password = passwordInput.value;

    const bar = document.getElementById("strength-bar");
    const text = document.getElementById("strength-text");

    let strength = 0;

    if (password.length > 5) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;

    if (!bar || !text) return;

    switch (strength) {
      case 0:
      case 1:
        bar.style.width = "25%";
        bar.style.background = "red";
        text.innerText = "Weak Password";
        text.style.color = "red";
        break;

      case 2:
        bar.style.width = "50%";
        bar.style.background = "orange";
        text.innerText = "Medium Password";
        text.style.color = "orange";
        break;

      case 3:
      case 4:
        bar.style.width = "100%";
        bar.style.background = "limegreen";
        text.innerText = "Strong Password";
        text.style.color = "limegreen";
        break;
    }
  });
}