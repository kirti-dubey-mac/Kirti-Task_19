const services = [
  { id: 1, name: "Dry Cleaning", price: 200, img: "https://images.unsplash.com/photo-1545173168-9f1947eebb7f?w=600&q=80" },
  { id: 2, name: "Ironing", price: 30, img: "https://images.unsplash.com/photo-1489274495757-95c7c837b101?w=600&q=80" },
  { id: 3, name: "Wedding Dress Cleaning", price: 2400, img: "https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=600&q=80" },
  { id: 4, name: "Wash And Fold", price: 140, img: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=600&q=80" },
  { id: 6, name: "Leather & Suede Cleaning", price: 999, img: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600&q=80" },
];

let currentIndex = 0;
let cart = [];

const serviceDisplay = document.getElementById("serviceDisplay");
const cartBody = document.getElementById("cartBody");
const emptyCartMsg = document.getElementById("emptyCartMsg");
const totalAmountEl = document.getElementById("totalAmount");
const bookNowBtn = document.getElementById("bookNowBtn");
const bookHint = document.getElementById("bookHint");
const bookingForm = document.getElementById("bookingForm");
const logoutBtn = document.getElementById("logoutBtn");

function renderService() {
  if (currentIndex >= services.length) {
    serviceDisplay.innerHTML = `
      <div class="done-msg">
        <p><strong>You've browsed all services!</strong></p>
        <p class="muted">Review your cart on the left and book now.</p>
      </div>`;
    return;
  }

  const service = services[currentIndex];
  serviceDisplay.innerHTML = `
    <img src="${service.img}" alt="${service.name}" />
    <div class="service-info">
      <h3>${service.name}</h3>
      <div class="service-price">₹${service.price.toFixed(2)}</div>
      <div class="service-actions">
        <button class="skip-btn" id="skipBtn">Skip Item</button>
        <button class="add-btn" id="addBtn">Add Item</button>
      </div>
    </div>
  `;

  document.getElementById("skipBtn").addEventListener("click", () => {
    currentIndex++;
    renderService();
  });

  document.getElementById("addBtn").addEventListener("click", () => {
    cart.push(service);
    currentIndex++;
    renderCart();
    renderService();
  });
}

function renderCart() {
  cartBody.innerHTML = "";

  if (cart.length === 0) {
    emptyCartMsg.style.display = "block";
  } else {
    emptyCartMsg.style.display = "none";
    cart.forEach((item, index) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${index + 1}</td>
        <td>${item.name}</td>
        <td>₹${item.price.toFixed(2)}</td>
        <td><button class="remove-btn" data-index="${index}" title="Remove">&times;</button></td>
      `;
      cartBody.appendChild(row);
    });

    cartBody.querySelectorAll(".remove-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const idx = Number(e.currentTarget.dataset.index);
        cart.splice(idx, 1);
        renderCart();
      });
    });
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  totalAmountEl.textContent = `₹${total.toFixed(2)}`;

  const hasItems = cart.length > 0;
  bookNowBtn.disabled = !hasItems;
  bookHint.style.display = hasItems ? "none" : "block";
}

bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (cart.length === 0) return;

  const name = document.getElementById("fullName").value.trim();
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  alert(`Thanks, ${name}! Your booking for ₹${total.toFixed(2)} has been received.`);

  cart = [];
  currentIndex = 0;
  bookingForm.reset();
  renderCart();
  renderService();
});

logoutBtn.addEventListener("click", () => {
  alert("You have been logged out.");
});

renderCart();
renderService();