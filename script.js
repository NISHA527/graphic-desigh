// -------- AUTH HANDLING (first screen) --------
const authSection = document.getElementById("auth");
const appWrapper = document.getElementById("app");

const authTabs = document.querySelectorAll(".auth-tab");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

function switchAuthMode(mode) {
  if (mode === "login") {
    loginForm.classList.remove("hidden");
    signupForm.classList.add("hidden");
  } else {
    signupForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
  }

  authTabs.forEach((tab) => {
    const tabMode = tab.getAttribute("data-mode");
    tab.classList.toggle("active", tabMode === mode);
  });
}

authTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const mode = tab.getAttribute("data-mode");
    switchAuthMode(mode);
  });
});

function enterApp() {
  // Hide login/signup screen and show main app + home section
  authSection.style.display = "none";
  appWrapper.classList.remove("hidden");
  showSection("home");
}

// Fake login handler (front-end demo)
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Login successful (demo only).");
    enterApp();
  });
}

// Fake signup handler (front-end demo)
if (signupForm) {
  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Account created successfully (demo only).");
    enterApp();
  });
}

// -------- MAIN APP NAVIGATION --------
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".section");

function showSection(id) {
  sections.forEach((sec) => {
    if (sec.id === id) {
      sec.classList.add("visible");
    } else {
      sec.classList.remove("visible");
    }
  });

  navLinks.forEach((link) => {
    const target = link.getAttribute("data-target");
    if (target === id) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

// Navigation click
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const target = link.getAttribute("data-target");
    if (target) {
      showSection(target);
    }
  });
});

// "Book Appointment" button scrolls to appointment inside Home
const bookNowBtn = document.getElementById("bookNowBtn");
if (bookNowBtn) {
  bookNowBtn.addEventListener("click", () => {
    showSection("home");
    const appointment = document.getElementById("appointment");
    if (appointment) {
      appointment.scrollIntoView({ behavior: "smooth" });
    }
  });
}

// Simple fake submit handlers (only for front-end demo)
const appointmentForm = document.getElementById("appointmentForm");
if (appointmentForm) {
  appointmentForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Your dental appointment has been registered! ✅");
    appointmentForm.reset();
  });
}

const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you! We will contact you soon.");
    contactForm.reset();
  });
}

// Default: show login first, but prepare home section
showSection("home");
switchAuthMode("login");
