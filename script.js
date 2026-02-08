/* =====================================
   GLOBAL ANIMATION ON LOAD
===================================== */
document.addEventListener("DOMContentLoaded", () => {
  const animatedCards = document.querySelectorAll(
    ".place-card, .facility-card, .gallery-card, .price-card"
  );

  animatedCards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";

    setTimeout(() => {
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, index * 120);
  });

  // Attach selected plan if on booking page
  attachSelectedPlan();
});

/* =========================
   ABOUT PAGE ANIMATIONS
========================= */

document.addEventListener("DOMContentLoaded", () => {

  /* HERO TEXT ANIMATION */
  const heroText = document.querySelector(".about-overlay");
  if (heroText) {
    heroText.style.opacity = "0";
    heroText.style.transform = "translateY(30px)";

    setTimeout(() => {
      heroText.style.transition = "0.8s ease";
      heroText.style.opacity = "1";
      heroText.style.transform = "translateY(0)";
    }, 200);
  }

  /* INFO BOX ANIMATION */
  const infoBoxes = document.querySelectorAll(".info-box");
  infoBoxes.forEach((box, index) => {
    box.style.opacity = "0";
    box.style.transform = "translateY(20px)";

    setTimeout(() => {
      box.style.transition = "0.6s ease";
      box.style.opacity = "1";
      box.style.transform = "translateY(0)";
    }, 300 + index * 150);
  });

  /* ABOUT CARDS SCROLL ANIMATION */
  const aboutCards = document.querySelectorAll(".about-card");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }
      });
    },
    { threshold: 0.15 }
  );

  aboutCards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";
    card.style.transition = "0.7s ease";
    observer.observe(card);
  });

});
/* =====================================
   INDEX PAGE – BOOK NOW
===================================== */
function bookFromHome() {
  // default plan = Signature Suite
  localStorage.setItem("selectedPlan", "Signature Suite");
  localStorage.setItem("selectedPrice", 620);
  window.location.href = "booking.html";
}


/* =====================================
   PRICING PAGE – SELECT PLAN
===================================== */
function selectPlan(planName, planPrice) {
  localStorage.setItem("selectedPlan", planName);
  localStorage.setItem("selectedPrice", planPrice);
  window.location.href = "booking.html";
}


/* =====================================
   BOOKING PAGE – LOAD SELECTED PLAN
===================================== */
function attachSelectedPlan() {
  const planInput = document.getElementById("selectedPlan");
  const priceInput = document.getElementById("pricePerNight");

  if (!planInput || !priceInput) return; // not booking page

  const plan = localStorage.getItem("selectedPlan");
  const price = localStorage.getItem("selectedPrice");

  if (!plan || !price) {
    alert("Please select a plan first.");
    window.location.href = "pricing.html";
    return;
  }

  planInput.value = plan;
  priceInput.value = "HK$ " + price;
}


/* =====================================
   BOOKING PAGE 
===================================== */
function addBooking(event) {
  event.preventDefault(); // stop page refresh

  // INPUTS
  const owner = document.getElementById("ownerName").value;
  const email = document.getElementById("email").value;
  const pet = document.getElementById("petName").value;
  const petSizeExtra = parseInt(document.getElementById("petSize").value);

  const roomSelect = document.getElementById("roomType");
  const roomName = roomSelect.options[roomSelect.selectedIndex].text;
  const roomPrice = parseInt(roomSelect.value);

  const checkIn = new Date(document.getElementById("checkIn").value);
  const checkOut = new Date(document.getElementById("checkOut").value);

  // VALIDATION
  if (!owner || !email || !pet || !checkIn || !checkOut) {
    alert("Please fill in all fields");
    return;
  }

  // NIGHTS CALCULATION
  const nights = (checkOut - checkIn) / (1000 * 60 * 60 * 24);
  if (nights <= 0) {
    alert("Check-out must be after check-in");
    return;
  }

  // TOTAL PRICE
  const total = nights * roomPrice + petSizeExtra;

  // INSERT TABLE ROW
  const table = document.getElementById("bookingList");
  const row = document.createElement("tr");

  row.innerHTML = `
    <td>${owner}</td>
    <td>${pet}</td>
    <td>${roomName}</td>
    <td>${nights}</td>
    <td>${total}</td>
  `;

  table.appendChild(row);

  // CLEAR FORM
  event.target.reset();
}
/* =========================
   SIGN IN LOGIC
========================= */

function signIn() {
  const email = document.getElementById("signinEmail").value.trim();
  const password = document.getElementById("signinPassword").value.trim();
  const error = document.getElementById("signinError");

  // demo account (for assignment)
  if (email === "admin@petstay.com" && password === "123456") {
    localStorage.setItem("petstayLoggedIn", "true");
    window.location.href = "index.html";
  } else {
    error.style.display = "block";
  }
}
/* =========================
   LOGIN SYSTEM (DEMO)
========================= */

// Run on every page load
document.addEventListener("DOMContentLoaded", () => {
  updateAccountUI();
  enableEnterNavigation();
});

/* ===== LOGIN ===== */
function loginUser() {
  const email = document.getElementById("loginEmail")?.value.trim();
  const password = document.getElementById("loginPassword")?.value.trim();
  const error = document.getElementById("loginError");

  if (!email || !password) {
    error.textContent = "Please fill in all fields";
    error.style.display = "block";
    return;
  }

  // demo login (assignment-safe)
  localStorage.setItem("petstayUser", email);
  localStorage.setItem("petstayLoggedIn", "true");

  window.location.href = "booking.html";
}

/* ===== LOGOUT ===== */
function logoutUser() {
  localStorage.removeItem("petstayUser");
  localStorage.removeItem("petstayLoggedIn");

  window.location.href = "index.html";
}

/* ===== UPDATE HEADER ACCOUNT ===== */
function updateAccountUI() {
  const isLoggedIn = localStorage.getItem("petstayLoggedIn");
  const email = localStorage.getItem("petstayUser");

  const accountBtn = document.getElementById("accountBtn");

  if (!accountBtn) return;

  if (isLoggedIn) {
    accountBtn.textContent = email.split("@")[0];
    accountBtn.href = "account.html";
  } else {
    accountBtn.textContent = "Account";
    accountBtn.href = "signin.html";
  }
}

/* ===== ENTER KEY NAVIGATION ===== */
function enableEnterNavigation() {
  const emailInput = document.getElementById("loginEmail");
  const passwordInput = document.getElementById("loginPassword");

  if (!emailInput || !passwordInput) return;

  emailInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      passwordInput.focus();
    }
  });

  passwordInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      loginUser();
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const footer = document.querySelector(".site-footer");
  if (!footer) return;

  // Example: hide footer on login page
  if (window.location.pathname.includes("login")) {
    footer.style.display = "none";
  }
});