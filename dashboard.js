const currentUser = JSON.parse(localStorage.getItem("currentUser"));
const allUsers = JSON.parse(localStorage.getItem("users")) || [];
const welcome = document.getElementById("welcome");
const grid = document.getElementById("slotGrid");

// Get user mobile number
const userData = allUsers.find((u) => u.email === currentUser.email);
const userMobile = userData?.mobile || "Not Found";

// Set welcome message
welcome.innerText = `Welcome, ${currentUser.name} (User)`;

const TWO_HOURS = 2 * 60 * 60 * 1000; // 2 hours in milliseconds

let selectedSlotIndex = null;

// Load slots from localStorage and clear expired slots
function loadSlots() {
  let storedSlots =
    JSON.parse(localStorage.getItem("parkingSlots")) || Array(10).fill(null);
  const now = Date.now();

  for (let i = 0; i < storedSlots.length; i++) {
    const slot = storedSlots[i];
    if (slot && slot.timestamp && now - slot.timestamp >= TWO_HOURS) {
      storedSlots[i] = null; // Make slot available after 2 hours
    }
  }

  localStorage.setItem("parkingSlots", JSON.stringify(storedSlots));
  return storedSlots;
}

let slots = loadSlots();

// Count how many slots user has already booked
function getUserSlotCount(email) {
  return slots.filter((slot) => slot && slot.email === email).length;
}

// Render the parking grid
function renderGrid() {
  grid.innerHTML = "";
  slots = loadSlots(); // Reload slots before rendering

  slots.forEach((slot, index) => {
    const slotDiv = document.createElement("div");
    slotDiv.className = "slot";
    if (slot) {
      slotDiv.classList.add("occupied");
    }

    slotDiv.innerHTML = `
            <img src="${slot ? "Capture3.png" : "road2.png"}" 
                 alt="${slot ? "Car" : "Road"}" 
                 class="slot-icon" />
            <span class="slot-label">Slot ${index + 1}</span>
        `;

    if (!slot) {
      slotDiv.onclick = () => handleSlotClick(index);
    }
    grid.appendChild(slotDiv);
  });
}

// Handle slot click
function handleSlotClick(index) {
  if (slots[index]) {
    alert("This spot is already occupied.");
    return;
  }

  const bookedCount = getUserSlotCount(currentUser.email);
  if (bookedCount >= 2) {
    alert("You have already booked 2 slots. Cannot book more.");
    return;
  }

  selectedSlotIndex = index;
  paymentDone = false;
  document.getElementById("paymentStatus").style.display = "none";
  document.getElementById("confirmBtn").disabled = true;

  document.getElementById("modalEmail").innerText = currentUser.email;
  document.getElementById("modalMobile").innerText = userMobile;
  document.getElementById("modalSlot").innerText = `Slot ${index + 1}`;
  document.getElementById("modalTime").innerText = new Date().toLocaleString();

  document.getElementById("reserveModal").style.display = "block";
}

// Payment Simulation
let paymentDone = false;

function processPayment() {
  setTimeout(() => {
    paymentDone = true;
    document.getElementById("paymentStatus").style.display = "block";
    document.getElementById("confirmBtn").disabled = false;
    alert("Payment of ₹100 successful!");
  }, 500);
}

// Confirm reservation
function confirmReservation() {
  if (!paymentDone) {
    alert("Please complete payment first.");
    return;
  }

  if (selectedSlotIndex !== null) {
    slots[selectedSlotIndex] = {
      email: currentUser.email,
      mobile: userMobile,
      timestamp: Date.now(),
    };

    localStorage.setItem("parkingSlots", JSON.stringify(slots));
    alert(`Slot ${selectedSlotIndex + 1} reserved successfully for 2 hours.`);
    closeModal();
    renderGrid();
  }
}

// Close modal
function closeModal() {
  document.getElementById("reserveModal").style.display = "none";
  selectedSlotIndex = null;
}

// Logout function
function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
}

// Initial render
renderGrid();
