// Amazon Clone Interactive JavaScript
console.log("✅ Amazon Clone Loaded Successfully!");

// ---------- Welcome Message ----------
window.addEventListener("load", () => {
  alert("👋 Welcome to the Amazon Clone! Explore and enjoy browsing products.");
});

// ---------- Search Bar Function ----------
const searchInput = document.querySelector(".search-input");
const searchBtn = document.querySelector(".search-btn");

searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if (query === "") {
    alert("Please type something to search!");
  } else {
    alert(`🔍 Searching for "${query}" ... (Feature coming soon)`);
  }
});

// ---------- Cart Counter Simulation ----------
const cartIcon = document.querySelector(".nav-cart");
let cartCount = 0;

// Create cart count badge
const cartBadge = document.createElement("span");
cartBadge.textContent = cartCount;
cartBadge.style.background = "orange";
cartBadge.style.color = "black";
cartBadge.style.fontWeight = "bold";
cartBadge.style.padding = "3px 6px";
cartBadge.style.borderRadius = "50%";
cartBadge.style.position = "relative";
cartBadge.style.top = "-10px";
cartBadge.style.left = "-5px";
cartBadge.style.fontSize = "12px";
cartIcon.appendChild(cartBadge);

cartIcon.addEventListener("click", () => {
  cartCount++;
  cartBadge.textContent = cartCount;
  alert(`🛒 You added an item to your cart! Total items: ${cartCount}`);
});

// ---------- Hover Animations for Boxes ----------
const boxes = document.querySelectorAll(".box1");
boxes.forEach((box) => {
  box.addEventListener("mouseenter", () => {
    box.style.transform = "scale(1.03)";
    box.style.transition = "transform 0.3s ease";
  });
  box.addEventListener("mouseleave", () => {
    box.style.transform = "scale(1)";
  });
});

// ---------- Back to Top ----------
const backToTop = document.querySelector(".footer1");
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ---------- Sub Navbar Click Alert ----------
const navItems = document.querySelectorAll(".sub-navbar li");
navItems.forEach((item) => {
  item.addEventListener("click", () => {
    alert(`🧭 You clicked on "${item.textContent.trim()}" (Feature coming soon!)`);
  });
});

// ---------- Footer Hover Highlight ----------
const footerLinks = document.querySelectorAll(".footer2 li");
footerLinks.forEach((link) => {
  link.addEventListener("mouseenter", () => {
    link.style.color = "#febd69";
    link.style.textDecoration = "underline";
  });
  link.addEventListener("mouseleave", () => {
    link.style.color = "#ddd";
    link.style.textDecoration = "none";
  });
});

// ---------- Scroll Animation for Deal Banner ----------
const dealBanner = document.querySelector(".deal-banner");
window.addEventListener("scroll", () => {
  const rect = dealBanner.getBoundingClientRect();
  if (rect.top < window.innerHeight - 100) {
    dealBanner.style.transition = "all 0.8s ease";
    dealBanner.style.transform = "translateY(0)";
    dealBanner.style.opacity = "1";
  }
});
dealBanner.style.opacity = "0";
dealBanner.style.transform = "translateY(100px)";
