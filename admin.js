const userTableBody = document.querySelector("#userTable tbody");
const slotTableBody = document.querySelector("#slotTable tbody");

const users = JSON.parse(localStorage.getItem("users")) || [];
const slots =
  JSON.parse(localStorage.getItem("parkingSlots")) || Array(10).fill(null);

// Helper: Get current date/time
function formatDateTime() {
  const now = new Date();
  return {
    date: now.toLocaleDateString(),
    time: now.toLocaleTimeString(),
  };
}

// Render user info table
function renderUserTable() {
  userTableBody.innerHTML = "";
  
  // Admin emails list (filter them out)
  const adminEmails = ["Zarupatel1510@email.com", "test@yahoo.com"];

  users
    .filter(user => !adminEmails.includes(user.email))  // Only normal users
    .forEach((user) => {
      const userRow = document.createElement("tr");
      
      // Now check slots based on object (s.email === user.email)
      const userSlots = slots
        .map((s, i) => (s && s.email === user.email ? `Slot ${i + 1}` : null))
        .filter(Boolean)
        .join(", ");
      
      const { date, time } = formatDateTime();

      userRow.innerHTML = `
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.phone}</td>
            <td>${user.password}</td>
            <td>${date}</td>
            <td>${time}</td>
            <td>${userSlots || "-"}</td>
        `;
      userTableBody.appendChild(userRow);
    });
}



// Render slot info table

function renderSlotTable() {
  slotTableBody.innerHTML = "";
  slots.forEach((slot, index) => {
    const row = document.createElement("tr");
    const isOccupied = !!slot;
    let bookedBy = "-";
    
    // Check if slot is an object and has name property
    if (isOccupied) {
  if (typeof slot === 'object') {
    if (slot.name) {
      bookedBy = slot.name;
    } else if (slot.email) {
      bookedBy = slot.email;
    } else {
      bookedBy = "-";
    }
  } else {
    bookedBy = "-";
  }
}


    row.innerHTML = `
      <td>Slot ${index + 1}</td>
      <td>${isOccupied ? "Occupied" : "Available"}</td>
      <td>${bookedBy}</td>
      <td>
        <button onclick="toggleSlot(${index})">
          ${isOccupied ? "Delete" : "Mark Occupied"}
        </button>
      </td>
    `;
    slotTableBody.appendChild(row);
  });
}


// Toggle slot status
function toggleSlot(index) {
  if (slots[index]) {
    slots[index] = null;
  } else {
    // Select first available user
    const adminEmails = ["Zarupatel1510@email.com", "test@yahoo.com"];
    const availableUsers = users.filter(user => !adminEmails.includes(user.email));

    if (availableUsers.length === 0) {
      alert("No users available to assign this slot.");
      return;
    }

    const selectedUser = availableUsers[0]; // Assign first user
    slots[index] = { name: selectedUser.name, email: selectedUser.email };
  }
  localStorage.setItem("parkingSlots", JSON.stringify(slots));
  renderSlotTable();
  renderUserTable();
}


// Initial render
renderUserTable();
renderSlotTable();
const slot =
  JSON.parse(localStorage.getItem("parkingSlots")) || Array(10).fill(null);

const totalSlots = slots.length;
const occupiedSlots = slots.filter((slot) => slot !== null).length;
const availableSlots = totalSlots - occupiedSlots;
const availabilityPercent = Math.round((availableSlots / totalSlots) * 100);
const payments = occupiedSlots * 100; // example: ₹100 per slot

// Update DOM
document.getElementById("total-slots").textContent = totalSlots;
document.getElementById("occupied-slots").textContent = occupiedSlots;
document.getElementById("available-percent").textContent =
  availabilityPercent + "%";
document.getElementById("payments").textContent = "₹" + payments;

 function logout() {
    // Remove logged-in user
    localStorage.removeItem("currentUser");

    // Redirect to index.html
    window.location.href = "index.html";
  }

// Render Doughnut Chart
const ctx = document.getElementById("miniChart").getContext("2d");
new Chart(ctx, {
  type: "doughnut",
  data: {
    labels: ["Occupied", "Available"],
    datasets: [
      {
        data: [occupiedSlots, availableSlots],
        backgroundColor: ["#ff6384", "#36a2eb"],
        borderWidth: 1,
      },
    ],
  },
  options: {
    cutout: "70%",
    responsive: false,
    plugins: {
      legend: {
        display: true,
        position: "bottom",
      },
    },
  },
});

