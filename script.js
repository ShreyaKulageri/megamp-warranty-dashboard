"use strict";

const claims = [
  { claimNo: "WC-2048", serial: "MGP-12V-2401-08342", model: "VoltEdge 12V 100Ah", customer: "Ananya Rao", location: "Bengaluru", date: "2026-11-28", status: "Inspection" },
  { claimNo: "WC-2047", serial: "MGP-24V-2312-07186", model: "VoltEdge 24V 150Ah", customer: "Rohan Mehta", location: "Pune", date: "2026-11-27", status: "New" },
  { claimNo: "WC-2046", serial: "MGP-12V-2402-09124", model: "PowerMax 12V 150Ah", customer: "Kavya Nair", location: "Kochi", date: "2026-11-25", status: "Approved" },
  { claimNo: "WC-2045", serial: "MGP-48V-2309-06451", model: "VoltEdge 48V 100Ah", customer: "Arjun Desai", location: "Ahmedabad", date: "2026-11-23", status: "Inspection" },
  { claimNo: "WC-2044", serial: "MGP-12V-2403-10318", model: "PowerMax 12V 100Ah", customer: "Meera Iyer", location: "Chennai", date: "2026-11-21", status: "Rejected" },
  { claimNo: "WC-2043", serial: "MGP-24V-2401-08407", model: "VoltEdge 24V 200Ah", customer: "Ishaan Kapoor", location: "New Delhi", date: "2026-11-19", status: "New" },
  { claimNo: "WC-2042", serial: "MGP-12V-2311-06839", model: "PowerMax 12V 150Ah", customer: "Diya Kulkarni", location: "Mumbai", date: "2026-11-17", status: "Approved" },
  { claimNo: "WC-2041", serial: "MGP-48V-2402-09561", model: "VoltEdge 48V 200Ah", customer: "Aditya Sen", location: "Kolkata", date: "2026-11-15", status: "Inspection" },
  { claimNo: "WC-2040", serial: "MGP-12V-2404-11275", model: "VoltEdge 12V 100Ah", customer: "Sana Khan", location: "Hyderabad", date: "2026-11-13", status: "Rejected" },
  { claimNo: "WC-2039", serial: "MGP-24V-2310-06618", model: "PowerMax 24V 100Ah", customer: "Vikram Joshi", location: "Jaipur", date: "2026-11-11", status: "New" },
  { claimNo: "WC-2038", serial: "MGP-12V-2401-08203", model: "VoltEdge 12V 150Ah", customer: "Nisha Reddy", location: "Visakhapatnam", date: "2026-11-09", status: "Inspection" },
  { claimNo: "WC-2037", serial: "MGP-48V-2312-07428", model: "PowerMax 48V 100Ah", customer: "Rahul Bhat", location: "Mysuru", date: "2026-11-07", status: "Approved" },
  { claimNo: "WC-2036", serial: "MGP-24V-2403-10753", model: "VoltEdge 24V 150Ah", customer: "Pooja Shah", location: "Surat", date: "2026-11-05", status: "New" },
  { claimNo: "WC-2035", serial: "MGP-12V-2310-06592", model: "PowerMax 12V 100Ah", customer: "Kabir Chawla", location: "Lucknow", date: "2026-11-03", status: "Rejected" },
  { claimNo: "WC-2034", serial: "MGP-48V-2401-08674", model: "VoltEdge 48V 100Ah", customer: "Tara Menon", location: "Coimbatore", date: "2026-11-01", status: "Inspection" }
];

const transitions = {
  New: ["Inspection"],
  Inspection: ["Approved", "Rejected"],
  Approved: [],
  Rejected: []
};

const elements = {
  body: document.getElementById("claims-body"),
  summary: document.querySelector(".summary-grid"),
  search: document.getElementById("search"),
  filter: document.getElementById("status-filter"),
  results: document.getElementById("results-text"),
  recordCount: document.getElementById("record-count"),
  notice: document.getElementById("notice")
};

function initials(name) {
  return name.split(/\s+/).slice(0, 2).map(part => part[0]).join("").toUpperCase();
}

function formatDate(value) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(new Date(`${value}T00:00:00`));
}

function visibleClaims() {
  const query = elements.search.value.trim().toLocaleLowerCase();
  const selectedStatus = elements.filter.value;

  return claims.filter(claim => {
    const matchesStatus = !selectedStatus || claim.status === selectedStatus;
    const searchText = `${claim.claimNo} ${claim.serial}`.toLocaleLowerCase();

    return matchesStatus && searchText.includes(query);
  });
}

function updateSummary() {
  const counts = claims.reduce((result, claim) => {
    result[claim.status] += 1;
    return result;
  }, { New: 0, Inspection: 0, Approved: 0, Rejected: 0 });

  document.getElementById("total-count").textContent = claims.length;
  document.getElementById("new-count").textContent = counts.New;
  document.getElementById("inspection-count").textContent = counts.Inspection;
  document.getElementById("approved-count").textContent = counts.Approved;
  document.getElementById("rejected-count").textContent = counts.Rejected;
  elements.summary.setAttribute("aria-busy", "false");
}

function createCell(className, content) {
  const cell = document.createElement("td");
  if (className) cell.className = className;
  if (content instanceof Node) cell.append(content);
  else cell.textContent = content;
  return cell;
}

function createCustomerCell(name) {
  const wrapper = document.createElement("div");
  wrapper.className = "customer-cell";
  const avatar = document.createElement("span");
  avatar.className = "customer-avatar";
  avatar.setAttribute("aria-hidden", "true");
  avatar.textContent = initials(name);
  const label = document.createElement("span");
  label.className = "customer-name";
  label.textContent = name;
  wrapper.append(avatar, label);
  return wrapper;
}

function createLocationCell(location) {
  const wrapper = document.createElement("span");
  wrapper.className = "location-cell";
  wrapper.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13 6.7c0 3.4-5 7.3-5 7.3S3 10.1 3 6.7a5 5 0 1 1 10 0Z"/><circle cx="8" cy="6.5" r="1.6"/></svg>';
  const label = document.createElement("span");
  label.textContent = location;
  wrapper.append(label);
  return wrapper;
}

function createActions(claim) {
  const wrapper = document.createElement("div");
  wrapper.className = "action-group";
  const nextStatuses = transitions[claim.status];

  if (nextStatuses.length === 0) {
    const completed = document.createElement("span");
    completed.className = "completed-label";
    completed.textContent = "Completed";
    wrapper.append(completed);
    return wrapper;
  }

  nextStatuses.forEach(nextStatus => {
    const button = document.createElement("button");
    const actionLabel = nextStatus === "Inspection" ? "Start inspection" : nextStatus === "Approved" ? "Approve" : "Reject";
    button.type = "button";
    button.className = "action-button";
    button.setAttribute("aria-label", `${actionLabel} for ${claim.claimNo}`);
    button.textContent = actionLabel;

    if (nextStatus === "Inspection") button.classList.add("start-inspection");
    if (nextStatus === "Approved") button.classList.add("approve-button");
    if (nextStatus === "Rejected") button.classList.add("reject-button");

    button.addEventListener("click", () => updateClaim(claim.claimNo, nextStatus));
    wrapper.append(button);
  });

  return wrapper;
}

function renderTable() {
  const filteredClaims = visibleClaims();
  const fragment = document.createDocumentFragment();

  if (filteredClaims.length === 0) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.className = "empty-state";
    cell.colSpan = 8;
    const message = document.createElement("div");
    message.className = "empty-state-content";
    const title = document.createElement("strong");
    title.textContent = "No matching claims";
    const detail = document.createElement("span");
    detail.textContent = "Try another claim number or battery serial, or clear your filters.";
    message.append(title, detail);
    cell.append(message);
    row.append(cell);
    fragment.append(row);
  } else {
    filteredClaims.forEach(claim => {
      const row = document.createElement("tr");
      const status = document.createElement("span");
      status.className = `status-badge status-${claim.status.toLowerCase()}`;
      status.textContent = claim.status === "Inspection" ? "Under inspection" : claim.status;

      row.append(
        createCell("claim-id", claim.claimNo),
        createCell("serial-number", claim.serial),
        createCell("", claim.model),
        createCell("", createCustomerCell(claim.customer)),
        createCell("", createLocationCell(claim.location)),
        createCell("", formatDate(claim.date)),
        createCell("", status),
        createCell("action-cell", createActions(claim))
      );
      fragment.append(row);
    });
  }

  elements.body.replaceChildren(fragment);
  elements.body.setAttribute("aria-busy", "false");
  elements.results.textContent = `Showing ${filteredClaims.length} of ${claims.length} claims`;
  elements.recordCount.textContent = `${filteredClaims.length} ${filteredClaims.length === 1 ? "record" : "records"}`;
}

function render() {
  updateSummary();
  renderTable();
}

function updateClaim(claimNo, nextStatus) {
  const claim = claims.find(item => item.claimNo === claimNo);
  if (!claim || !transitions[claim.status].includes(nextStatus)) return;

  claim.status = nextStatus;
  elements.notice.textContent = `${claimNo} moved to ${nextStatus === "Inspection" ? "Under inspection" : nextStatus}.`;
  render();
}

function exportVisibleClaims() {
  const headers = ["Claim Number", "Battery Serial Number", "Battery Model", "Customer Name", "Location", "Claim Date", "Status"];
  const rows = visibleClaims().map(claim => [
    claim.claimNo,
    claim.serial,
    claim.model,
    claim.customer,
    claim.location,
    claim.date,
    claim.status
  ]);
  const escapeCsv = value => `"${String(value).replace(/"/g, '""')}"`;
  const csv = [headers, ...rows].map(row => row.map(escapeCsv).join(",")).join("\r\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "megamp-warranty-claims.csv";
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function updateActiveNavigation(hash = window.location.hash) {
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const activeLink = navLinks.find(link => link.getAttribute("href") === hash) || navLinks[0];

  navLinks.forEach(link => {
    const isActive = link === activeLink;
    link.classList.toggle("is-active", isActive);
    if (isActive) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

elements.search.addEventListener("input", renderTable);
elements.filter.addEventListener("change", renderTable);
document.getElementById("clear-filters").addEventListener("click", () => {
  elements.search.value = "";
  elements.filter.value = "";
  renderTable();
  elements.search.focus();
});
document.getElementById("export-button").addEventListener("click", exportVisibleClaims);
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => updateActiveNavigation(link.getAttribute("href")));
});
window.addEventListener("hashchange", () => updateActiveNavigation());

document.addEventListener("keydown", event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    elements.search.focus();
  }
});

render();
updateActiveNavigation();
