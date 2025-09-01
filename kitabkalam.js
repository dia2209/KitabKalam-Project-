const productImages = {
  writing: ["images/pen.jpeg", "images/pencil.jpeg", "images/marker.jpeg"],
  paper: ["images/notebook.jpg", "images/planner.jpeg", "images/bullet.jpg"],
  art: ["images/art.jpg", "images/stencil3.png", "images/watercolor.jpg"],
  correction: ["images/eraser.jpeg", "images/ct1.jpg", "images/corr.jpg"],
};

const productDescriptions = {
  writing: ["Pen", "Pencil", "Marker"],
  paper: ["Spiral Notebook", "Planner", "Bullet Journal"],
  art: ["Craft Paper", "Stencil", "Watercolors"],
  correction: ["Eraser", "Correction Tapes", "Correction Fluids"],
};

const productPrices = {
  writing: ["NRS 12", "NRS 12", "NRS 15"],
  paper: ["NRS 143", "NRS 110", "NRS 169"],
  art: ["NRS 69", "NRS 59", "NRS 49"],
  correction: ["NRS 50", "NRS 30", "NRS 60"],
};

const productGalleries = {
  pen: ["images/pen.jpeg", "images/bl.png", "images/wp.jpg"],
  pencil: ["images/pencil.jpeg", "images/redpencil.jpg", "images/blackpencil.jpg"],
  marker: ["images/marker.jpeg", "images/marker2.jpg", "images/marker3.jpg"],
  spiralnotebook: ["images/notebook.jpeg", "images/notebook2.jpg", "images/notebook3.jpg"],
  planner: ["images/planner.jpeg", "images/planner1.jpg", "images/planner.jpg"],
  bulletjournal: ["images/bullet.jpg", "images/bullet1.jpeg", "images/bullet2.jpeg"],
  craftpaper: ["images/art.jpg"],
  stencil: ["images/stencil.jpg", "images/stencil3.png"],
  watercolors: ["images/watercolor.jpg", "images/watercolor2.jpeg"],
  eraser: ["images/eraser.jpeg", "images/eraser2.jpeg", "images/eraser1.jpg"],
  correctiontapes: ["images/ct1.jpg", "images/ct2.jpg", "images/ct3.jpg"],
  correctionfluids: ["images/corr.jpg", "images/corr2.jpg", "images/corr3.jpg"],
};

function renderProducts(category = "all") {
  const productGrid = document.getElementById("product-grid");
  productGrid.innerHTML = "";

  const categories = category === "all" ? Object.keys(productImages) : [category];
  categories.forEach(cat => {
    (productImages[cat] || []).forEach((_, idx) => {
      productGrid.appendChild(createProductCard(cat, idx));
    });
  });

  // Initialize LC Lightbox only once per unique group
  const groups = new Set();
  document.querySelectorAll('.lightbox-trigger').forEach(el => {
    const group = el.getAttribute('data-lcl-group');
    if (group) groups.add(group);
  });

  groups.forEach(group => {
    lc_lightbox(`[data-lcl-group="${group}"]`, {
      wrap_class: 'lcl_fade_oc',
      gallery: true,
      thumb_attr: 'data-lcl-thumb',
      skin: 'dark'
    });
  });
}


function createProductCard(category, index) {
  const card = document.createElement("div");
  card.className = "product-card";
  card.dataset.category = category;

  const nameText = productDescriptions[category][index];
  const priceText = productPrices[category][index];
  const productKey = nameText.toLowerCase().replace(/\s+/g, "");

  // Name
  const name = document.createElement("div");
  name.className = "product-name";
  name.textContent = nameText;

  // Price
  const price = document.createElement("div");
  price.className = "product-price";
  price.textContent = priceText;

  // Gallery container
  const galleryWrapper = document.createElement("div");

  const galleryImages = productGalleries[productKey] || [];
  galleryImages.forEach((src, i) => {
    const a = document.createElement("a");
    a.href = src;
    a.className = "lightbox-trigger";
    a.setAttribute("data-lcl-thumb", src);
    a.setAttribute("data-lcl-title", `${nameText} - ${priceText}`);
    a.setAttribute("data-lcl-group", productKey);
    if (i === 0) {
      const img = document.createElement("img");
      img.src = src;
      img.alt = nameText;
      img.className = "product-image";
      a.appendChild(img);
    } else {
      a.style.display = "none";
    }
    galleryWrapper.appendChild(a);
  });

  // Add to cart button
  const btnAdd = document.createElement("button");
  btnAdd.className = "add-to-cart btn";
  btnAdd.textContent = "Add to Cart";

  card.append(galleryWrapper, name, price, btnAdd);

  return card;
}
let cartItems = [];

function addToCart(name, price) {
  cartItems.push({ name, price });
  updateCartDisplay();
}

function updateCartDisplay() {
  const container = document.getElementById("cart-items");
  const totalElem = document.getElementById("cart-total");
  const countElem = document.getElementById("cart-count");

  container.innerHTML = "";
  let total = 0;

  cartItems.forEach((item, idx) => {
    const div = document.createElement("div");
    div.className = "cart-item";

    const name = document.createElement("span");
    name.textContent = item.name;

    const price = document.createElement("span");
    price.textContent = item.price;

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.className = "remove-btn";
    removeBtn.addEventListener("click", () => {
      cartItems.splice(idx, 1);
      updateCartDisplay();
    });

    div.append(name, price, removeBtn);
    container.appendChild(div);

    total += parseFloat(item.price.replace("NRS", "").trim());
  });

  totalElem.textContent = `NRS${total.toFixed(2)}`;
  countElem.textContent = `${cartItems.length} item${cartItems.length !== 1 ? "s" : ""}`;
}

function showSection(id) {
  document.querySelectorAll(".section").forEach(sec => sec.classList.remove("active"));
  const section = document.getElementById(id);
  if (section) {
    section.classList.add("active");
    if (id === "about") initializeMap();
  }
}

function validateForm() {
  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const phone = document.getElementById("phone").value.trim();
  const payment = document.getElementById("payment").value;
  const datepicker = document.getElementById("datepicker").value.trim();
  const error = document.getElementById("errorMsg");

  error.textContent = "";

  if (!username) {
    error.textContent = "Username is required.";
    return false;
  }
 const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!emailPattern.test(email)) {
  error.textContent = "Please enter a valid email address.";
  return false;
}

  if (email.includes("myktile@")) {
    error.textContent = "Email cannot contain 'myktile@'.";
    return false;
  }
  if (password.length < 6) {
    error.textContent = "Password must be at least 6 characters.";
    return false;
  }
  if (password === password.toLowerCase()) {
    error.textContent = "Password must have at least one uppercase letter.";
    return false;
  }
  if (!/[!@#$%&*]/.test(password)) {
    error.textContent = "Password must contain a special character (!,@,#,$,%,&,*).";
    return false;
  }
  if (phone.length !== 10 || isNaN(phone)) {
    error.textContent = "Phone number must be 10 digits.";
    return false;
  }
  if (/(\d)\1\1/.test(phone)) {
    error.textContent = "Phone number cannot contain repeating sequences like '000'.";
    return false;
  }
  if (!payment) {
    error.textContent = "Please select a payment method.";
    return false;
  }
  if (!datepicker) {
    error.textContent = "Please select a preferred delivery date.";
    return false;
  }

  alert("Form submitted successfully!");
  return true;
}

function initializeMap() {
  if (window.mapInitialized) return;
  window.mapInitialized = true;

  const map = L.map("map").setView([27.708856, 85.332376], 13);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
  }).addTo(map);

  L.marker([27.708856, 85.332376])
    .addTo(map)
    .bindPopup("KitabKalam Stationery Store<br>Putalisadak, Kathmandu")
    .openPopup();

  L.Routing.control({
    waypoints: [
      L.latLng(27.7000, 85.3333), // Origin
      L.latLng(27.708856, 85.332376), // Destination
    ],
    router: L.Routing.osrmv1({
      serviceUrl: "https://router.project-osrm.org/route/v1",
    }),
    showAlternatives: true,
    lineOptions: { styles: [{ color: "blue", opacity: 0.6, weight: 4 }] },
    createMarker: (i, wp) =>
      L.marker(wp.latLng).bindPopup(i === 0 ? "Origin" : "KitabKalam Store"),
  }).addTo(map);

  setTimeout(() => map.invalidateSize(), 200);
}

document.addEventListener("DOMContentLoaded", () => {
  renderProducts();

  // Navigation
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      showSection(link.dataset.section);
    });
  });

  // Dropdown hover menu with jQuery
  $(".nav-dropdown").hover(
    () => $(".dropdown-menu", ".nav-dropdown").stop(true, true).slideDown(200),
    () => $(".dropdown-menu", ".nav-dropdown").stop(true, true).slideUp(200)
  );

  // Category filter dropdown
  document.getElementById("category-filter").addEventListener("change", e => {
    renderProducts(e.target.value);
  });

  // Category links in dropdown menu
  document.querySelectorAll(".category").forEach(item => {
    item.addEventListener("click", e => {
      e.preventDefault();
      renderProducts(item.dataset.category);
      showSection("shop");
    });
  });

  // Hero Shop Now button
  document.getElementById("shop-btn").addEventListener("click", () => {
    renderProducts("all");
    document.getElementById("category-filter").value = "all";
    showSection("shop");
  });

  // Search bar filtering
  const searchInput = document.getElementById("search-input");
  searchInput.addEventListener("input", e => {
    const val = e.target.value.toLowerCase();
    document.querySelectorAll(".product-card").forEach(card => {
      const name = card.querySelector(".product-name").textContent.toLowerCase();
      card.style.display = name.includes(val) ? "block" : "none";
    });
  });

  // Focus search input on icon click
  document.getElementById("search-icon").addEventListener("click", () => {
    searchInput.focus();
  });

  // Add to cart button handling (event delegation)
  document.getElementById("product-grid").addEventListener("click", e => {
    if (e.target.classList.contains("add-to-cart")) {
      const card = e.target.closest(".product-card");
      const name = card.querySelector(".product-name").textContent;
      const price = card.querySelector(".product-price").textContent;
      addToCart(name, price);
    }
  });

  // Swiper slider
  new Swiper(".mySwiper", {
    loop: true,
    autoplay: { delay: 3000 },
    pagination: { el: ".swiper-pagination", clickable: true },
  });

  // Datepicker
  $("#datepicker").datepicker();

  // Initialize About section lightbox
  if (typeof lc_lightbox === "function") {
    lc_lightbox('.lightbox', {
      wrap_class: 'lcl_fade_oc',
      gallery: true,
      thumb_attr: 'data-lcl-thumb',
      skin: 'dark',
    });
  }

  // Checkout toggle button
  document.getElementById('checkoutBtn').addEventListener('click', function() {
    const form = document.getElementById('checkoutForm');
    form.classList.toggle('show');
    this.textContent = form.classList.contains('show') ? 'Hide Checkout Form' : 'Checkout';
  });

  // Form submit validation
  document.getElementById("checkoutForm").addEventListener("submit", e => {
    e.preventDefault();
    if (validateForm()) {
      // Here you can add your form submission logic, like sending data to server
      e.target.reset();
      document.getElementById("errorMsg").textContent = "";
    }
  });
});
