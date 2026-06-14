// script.js - frontend logic (login, fetch, logout & auth checks)
const API_ROOT = "../backend/";

// --- common utilities ---
function showConsole(...args){ console.log(...args); }
function logout() {
  localStorage.removeItem("emp_id");
  localStorage.removeItem("role");
  localStorage.removeItem("name");
  window.location.href = "index.html";
}

// attach logout handler in case the page has logoutBtn
document.addEventListener("click", (e) => {
  if (e.target && e.target.id === "logoutBtn") {
    logout();
  }
});

// --- LOGIN ---
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async function (ev) {
    ev.preventDefault();
    const formData = new FormData(this);

    try {
      const res = await fetch(API_ROOT + "login.php", { method: "POST", body: formData });
      const data = await res.json();

      if (data.status === "success") {
        // store session
        localStorage.setItem("emp_id", data.emp_id);
        localStorage.setItem("role", data.role);
        // optional: you can store a name if login returns one
        if (data.name) localStorage.setItem("name", data.name);

        alert("Login successful as " + data.role);
        if (data.role === "admin") window.location.href = "admin.html";
        else window.location.href = "employee.html";
      } else {
        alert(data.message || "Invalid credentials");
      }
    } catch (err) {
      console.error(err);
      alert("Network error. Check console.");
    }
  });
}

// --- AUTH GUARD for admin & employee pages ---
(function applyAuthGuard() {
  const path = window.location.pathname;
  if (path.includes("/admin.html") || path.endsWith("admin.html")) {
    const role = localStorage.getItem("role");
    if (role !== "admin") {
      alert("Please login as admin to access this page.");
      window.location.href = "index.html";
      return;
    }
    // set admin name
    const adminName = localStorage.getItem("name") || "Admin";
    const adminNameEl = document.getElementById("adminName");
    if (adminNameEl) adminNameEl.textContent = adminName;
    loadAdminLeaves();
  }

  if (path.includes("/employee.html") || path.endsWith("employee.html")) {
    const role = localStorage.getItem("role");
    if (role !== "employee") {
      alert("Please login as employee to access this page.");
      window.location.href = "index.html";
      return;
    }
    const empName = localStorage.getItem("name") || "Employee";
    const empNameEl = document.getElementById("empName");
    if (empNameEl) empNameEl.textContent = empName;
    // setup form
    const leaveForm = document.getElementById("leaveForm");
    if (leaveForm) leaveForm.addEventListener("submit", applyLeave);
    loadEmployeeLeaves();
  }
})();

// --- Employee: apply leave & fetch leaves ---
async function applyLeave(e) {
  e.preventDefault();
  const emp_id = localStorage.getItem("emp_id");
  const form = e.target;
  const formData = new FormData(form);
  formData.append("emp_id", emp_id);

  try {
    const res = await fetch(API_ROOT + "apply_leave.php", { method: "POST", body: formData });
    const data = await res.json();
    if (data.status === "success") {
      alert("Leave applied!");
      form.reset();
      loadEmployeeLeaves();
    } else {
      alert(data.message || "Unable to apply leave");
    }
  } catch (err) { console.error(err); alert("Network error"); }
}

async function loadEmployeeLeaves() {
  const emp_id = localStorage.getItem("emp_id");
  try {
    const res = await fetch(API_ROOT + "fetch_leaves.php?emp_id=" + emp_id);
    const leaves = await res.json();
    const tbody = document.querySelector("#leaveTable tbody");
    tbody.innerHTML = "";
    leaves.forEach(l => {
      const statusCls = l.status === "approved" ? "approved" : l.status === "rejected" ? "rejected" : "pending";
      const row = `<tr>
        <td>${l.start_date}</td>
        <td>${l.end_date}</td>
        <td>${l.type}</td>
        <td>${escapeHtml(l.reason)}</td>
        <td><span class="label ${statusCls}">${capitalize(l.status)}</span></td>
      </tr>`;
      tbody.insertAdjacentHTML("beforeend", row);
    });
  } catch (err) { console.error(err); }
}

// --- Admin: fetch leaves & update status ---
async function loadAdminLeaves() {
  try {
    const res = await fetch(API_ROOT + "fetch_admin_leaves.php");
    const leaves = await res.json();
    const tbody = document.querySelector("#adminTable tbody");
    tbody.innerHTML = "";
    leaves.forEach(l => {
      const statusCls = l.status === "approved" ? "approved" : l.status === "rejected" ? "rejected" : "pending";
      const actions = l.status === "pending"
        ? `<div class="table-actions">
            <button class="small-btn" onclick="updateStatus(${l.leave_id}, 'approved')">Approve</button>
            <button class="small-btn" onclick="updateStatus(${l.leave_id}, 'rejected')">Reject</button>
          </div>`
        : `<span class="label ${statusCls}">${capitalize(l.status)}</span>`;
      const row = `<tr>
        <td>${escapeHtml(l.name || "User")}</td>
        <td>${l.start_date}</td>
        <td>${l.end_date}</td>
        <td>${l.type}</td>
        <td>${escapeHtml(l.reason)}</td>
        <td><span class="label ${statusCls}">${capitalize(l.status)}</span></td>
        <td>${actions}</td>
      </tr>`;
      tbody.insertAdjacentHTML("beforeend", row);
    });
  } catch (err) { console.error(err); }
}

async function updateStatus(id, status) {
  if (!confirm(`Mark leave ${id} as ${status}?`)) return;
  const form = new FormData();
  form.append("leave_id", id);
  form.append("status", status);
  try {
    const res = await fetch(API_ROOT + "update_leave_status.php", { method: "POST", body: form });
    const data = await res.json();
    if (data.status === "success") {
      alert("Updated");
      loadAdminLeaves();
    } else alert("Failed to update");
  } catch (err) { console.error(err); alert("Network error"); }
}

// --- helpers ---
function escapeHtml(text = "") {
  return String(text).replace(/[&<>"']/g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
}
function capitalize(s){ return String(s||"").charAt(0).toUpperCase() + String(s||"").slice(1); }
