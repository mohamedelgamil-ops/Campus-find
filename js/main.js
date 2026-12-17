const form = document.getElementById("registerForm");

if (form) {
  form.addEventListener("submit", function (e) {
    let valid = true;

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const confirm = document.getElementById("confirm");

    function setError(input, message) {
      document.getElementById(input.id + "Error").textContent = message;
      input.classList.toggle("invalid", message !== "");
      if (message !== "") valid = false;
    }

    setError(name, name.value.trim().length < 3
      ? "Name must be at least 3 characters." : "");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setError(email, !emailPattern.test(email.value)
      ? "Enter a valid email." : "");

    setError(password, password.value.length < 8
      ? "Password must be at least 8 characters." : "");

    setError(confirm, confirm.value !== password.value
      ? "Passwords do not match." : "");

    if (!valid) e.preventDefault();
  });
}
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    let valid = true;

    const email = document.getElementById("email");
    const password = document.getElementById("password");

    function setError(input, message) {
      document.getElementById(input.id + "Error").textContent = message;
      input.classList.toggle("invalid", message !== "");
      if (message !== "") valid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setError(email, !emailPattern.test(email.value)
      ? "Enter a valid email." : "");

    setError(password, password.value === ""
      ? "Password is required." : "");

    if (!valid) e.preventDefault();
  });
}
const reportForm = document.getElementById("reportForm");

if (reportForm) {
  reportForm.addEventListener("submit", function (e) {
    let valid = true;

    function setError(input, message) {
      document.getElementById(input.id + "Error").textContent = message;
      input.classList.toggle("invalid", message !== "");
      if (message !== "") valid = false;
    }

    const title = document.getElementById("title");
    const type = document.getElementById("type");
    const category = document.getElementById("category");
    const location = document.getElementById("location");
    const description = document.getElementById("description");

    setError(title, title.value.trim().length < 3
      ? "Title must be at least 3 characters." : "");
    setError(type, type.value === "" ? "Choose lost or found." : "");
    setError(category, category.value === "" ? "Choose a category." : "");
    setError(location, location.value.trim() === ""
      ? "Location is required." : "");
    setError(description, description.value.trim().length < 10
      ? "Description must be at least 10 characters." : "");

    if (!valid) e.preventDefault();
  });
}
const claimsTable = document.getElementById("claimsTable");

if (claimsTable) {
  // بيانات شكلية، هتتغير بعدين لبيانات من الداتابيز
  const claims = [
    { id: 1, item: "Black Wallet", student: "Ahmed Ali",
      message: "It has my student ID inside.", status: "pending" },
    { id: 2, item: "iPhone 13", student: "Sara Mohamed",
      message: "Blue case with a crack on the corner.", status: "pending" },
    { id: 3, item: "Car Keys", student: "Omar Hassan",
      message: "Toyota key with a red keychain.", status: "pending" }
  ];

  const tbody = claimsTable.querySelector("tbody");

  function render() {
    tbody.innerHTML = "";
    claims.forEach(function (claim) {
      const tr = document.createElement("tr");
      tr.innerHTML =
        "<td>" + claim.id + "</td>" +
        "<td>" + claim.item + "</td>" +
        "<td>" + claim.student + "</td>" +
        "<td>" + claim.message + "</td>" +
        '<td class="status-' + claim.status + '">' + claim.status + "</td>" +
        "<td>" +
          (claim.status === "pending"
            ? '<button class="btn-sm btn-approve" data-id="' + claim.id + '" data-action="approved">Approve</button>' +
              '<button class="btn-sm btn-reject" data-id="' + claim.id + '" data-action="rejected">Reject</button>'
            : "—") +
        "</td>";
      tbody.appendChild(tr);
    });
  }

  tbody.addEventListener("click", function (e) {
    const btn = e.target.closest("button[data-id]");
    if (!btn) return;
    const claim = claims.find(function (c) {
      return c.id === Number(btn.dataset.id);
    });
    claim.status = btn.dataset.action;
    render();
  });

  render();
}