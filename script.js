// List of services shown to the user, one at a time
const services = [
  { id: 1, name: "Dry Cleaning", price: 200, img: "https://images.unsplash.com/photo-1545173168-9f1947eebb7f?w=600&q=80" },
  { id: 2, name: "Ironing", price: 30, img: "https://images.unsplash.com/photo-1489274495757-95c7c837b101?w=600&q=80" },
  { id: 3, name: "Wedding Dress Cleaning", price: 2400, img: "https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=600&q=80" },
  { id: 4, name: "Wash And Fold", price: 140, img: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=600&q=80" },
  { id: 5, name: "Leather & Suede Cleaning", price: 999, img: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600&q=80" },
];

// currentIndex keeps track of which service is currently shown
// cart holds all the services the user has added
let currentIndex = 0;
let cart = [];

// Grabbing all the elements we need from the DOM once, so we don't
// have to call getElementById again and again
const serviceDisplay = document.getElementById("serviceDisplay");
const cartBody = document.getElementById("cartBody");
const emptyCartMsg = document.getElementById("emptyCartMsg");
const totalAmountEl = document.getElementById("totalAmount");
const bookNowBtn = document.getElementById("bookNowBtn");
const bookHint = document.getElementById("bookHint");
const bookingForm = document.getElementById("bookingForm");
const logoutBtn = document.getElementById("logoutBtn");

// Shows the current service card on the right side.
// If we've gone through all services, show a "done" message instead.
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

  // building the service card HTML using the current service's data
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

  // Skip just moves to the next service without adding it to cart
  document.getElementById("skipBtn").addEventListener("click", () => {
    currentIndex++;
    renderService();
  });

  // Add pushes the current service into the cart array, then moves on
  document.getElementById("addBtn").addEventListener("click", () => {
    cart.push(service);
    currentIndex++;
    renderCart();
    renderService();
  });
}

// Rebuilds the cart table every time cart changes (add/remove).
// Also updates the total price and enables/disables the Book Now button.
function renderCart() {
  cartBody.innerHTML = "";

  if (cart.length === 0) {
    // show the "no items" message when cart is empty
    emptyCartMsg.style.display = "block";
  } else {
    emptyCartMsg.style.display = "none";

    // loop through cart and create a table row for each item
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

    // attach a click listener to every remove (x) button
    // using data-index to know which cart item to remove
    cartBody.querySelectorAll(".remove-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const idx = Number(e.currentTarget.dataset.index);
        cart.splice(idx, 1);
        renderCart(); // re-render after removing
      });
    });
  }

  // calculate total price of everything in the cart
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  totalAmountEl.textContent = `₹${total.toFixed(2)}`;

  // Book Now button only works if there's at least 1 item in cart
  const hasItems = cart.length > 0;
  bookNowBtn.disabled = !hasItems;
  bookHint.style.display = hasItems ? "none" : "block";
}

// Runs when the user submits the booking form
bookingForm.addEventListener("submit", (e) => {
  e.preventDefault(); // stop page from refreshing
  if (cart.length === 0) return; // safety check, shouldn't happen since button is disabled

  // reading the form values entered by the user
  const name = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  // basic password check - just making sure it's not too short
  if (password.length < 6) {
    alert("Password must be at least 6 characters.");
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  // confirming booking to the user
  alert(`Thanks, ${name}! Your booking for ₹${total.toFixed(2)} has been received.\nA confirmation will be sent to ${email}.`);

  // reset everything after successful booking
  cart = [];
  currentIndex = 0;
  bookingForm.reset();
  renderCart();
  renderService();
});

// simple logout, just shows an alert for now
logoutBtn.addEventListener("click", () => {
  alert("You have been logged out.");
});

// initial render when page loads
renderCart();
renderService();