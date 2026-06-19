// ===== Page navigation =====
const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");

navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const target = link.getAttribute("data-page");

    navLinks.forEach((l) => l.classList.remove("active"));
    pages.forEach((p) => p.classList.remove("active"));

    link.classList.add("active");
    document.getElementById(target).classList.add("active");
  });
});

// ===== Helper: toggle a form panel =====
function setupForm(openBtnId, formId, cancelBtnId) {
  const openBtn = document.getElementById(openBtnId);
  const form = document.getElementById(formId);
  const cancelBtn = document.getElementById(cancelBtnId);

  if (!openBtn || !form) return;

  openBtn.addEventListener("click", () => {
    form.classList.toggle("hidden");
  });

  if (cancelBtn) {
    cancelBtn.addEventListener("click", () => {
      form.classList.add("hidden");
    });
  }
}

setupForm("openEventForm", "eventForm", "cancelEventForm");
setupForm("openCategoryForm", "categoryForm", "cancelCategoryForm");
setupForm("openVenueForm", "venueForm", "cancelVenueForm");
setupForm("openTicketForm", "ticketForm", "cancelTicketForm");

// ===== Prevent actual form submission (demo only) =====
document.querySelectorAll("form").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Saved successfully (demo only — no backend connected).");
    form.closest(".form-card")?.classList.add("hidden");
    form.reset();
  });
});

// ===== Category filter for Events table =====
const categoryFilter = document.getElementById("categoryFilter");
if (categoryFilter) {
  categoryFilter.addEventListener("change", () => {
    const value = categoryFilter.value;
    const rows = document.querySelectorAll("#events .table tbody tr");

    rows.forEach((row) => {
      if (value === "all" || row.getAttribute("data-category") === value) {
        row.style.display = "";
      } else {
        row.style.display = "none";
      }
    });
  });
}

// ===== Generate report button (demo) =====
const downloadReport = document.getElementById("downloadReport");
if (downloadReport) {
  downloadReport.addEventListener("click", () => {
    alert("Generating payment report... (demo only)");
  });
}

// ===== Event action buttons (Edit / Publish / Delete / etc.) =====
document.querySelectorAll(".table .icon-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.disabled) return;
    const action = btn.textContent.trim();
    const row = btn.closest("tr");
    const name = row ? row.children[0].textContent.trim() : "item";
    alert(`${action} action triggered for "${name}" (demo only).`);
  });
});