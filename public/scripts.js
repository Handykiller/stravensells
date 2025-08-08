/*const BACKEND_URL = "http://localhost:3000"; // change to your deployed backend

async function postEntry(data) {
  await fetch(`${BACKEND_URL}/api/submit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
}

async function loadDashboard() {
  const res = await fetch(`${BACKEND_URL}/api/submissions`);
  const records = await res.json();
  const tbody = document.querySelector('#submissionsTable tbody');
  tbody.innerHTML = '';

  records.forEach(r => {
    const dt = new Date(r.created_at);
    const date = dt.toLocaleDateString('en-GB');
    const time = dt.toLocaleTimeString('en-GB');
    const day = dt.toLocaleDateString('en-GB', { weekday: 'long' });
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${date}</td>
      <td>${time}</td>
      <td>${day}</td>
      <td>${r.name}</td>
      <td>${r.items}</td>
      <td>${r.cost}</td>
      <td>
        Transport: ${r.transport_cost}<br>
        Lunch: ${r.lunch_cost}
      </td>
      <td>${r.total_extras}</td>
    `;
    tbody.appendChild(tr);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('entryForm')) {
    document.getElementById('entryForm').addEventListener('submit', async e => {
      e.preventDefault();
      const form = e.target;
      const data = Object.fromEntries(new FormData(form).entries());
      await postEntry(data);
      alert('Submitted successfully!');
      form.reset();
    });
  } else {
    loadDashboard();
  }
});
*/

const BACKEND_URL = "https://stravensells.onrender.com"; // change to deployed URL in production

// Function to post a new entry
async function postEntry(data) {
  await fetch(`${BACKEND_URL}/api/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
}

// Function to load dashboard data
async function loadDashboard() {
  try {
    const res = await fetch(`${BACKEND_URL}/api/submissions`);
    const records = await res.json();
    const tbody = document.querySelector("#submissionsTable tbody");
    if (!tbody) return;

    tbody.innerHTML = "";

    records.forEach(r => {
      const dt = new Date(r.created_at);
      const date = dt.toLocaleDateString("en-GB");
      const time = dt.toLocaleTimeString("en-GB");
      const day = dt.toLocaleDateString("en-GB", { weekday: "long" });

      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${date}</td>
        <td>${time}</td>
        <td>${day}</td>
        <td>${r.name}</td>
        <td>${r.items}</td>
        <td>${r.cost}</td>
        <td>${r.transport_cost}</td>
        <td>${r.lunch_cost}</td>
        <td>${r.total_extras}</td>
      `;
      tbody.appendChild(tr);
    });
  } catch (err) {
    console.error("Error loading dashboard:", err);
  }
}

// Wait until DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  // If entry form exists, bind submit handler
  const entryForm = document.getElementById("entryForm");
  if (entryForm) {
    entryForm.addEventListener("submit", async e => {
      e.preventDefault();
      const formData = Object.fromEntries(new FormData(entryForm).entries());
      await postEntry(formData);
      alert("Submitted successfully!");
      entryForm.reset();
    });
  }

  // If dashboard table exists, start auto-fetch every 2 seconds
  if (document.getElementById("submissionsTable")) {
    loadDashboard();
    setInterval(loadDashboard, 2000);
  }
});


