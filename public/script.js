// public/script.js

document.querySelectorAll(".gender-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".gender-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("gender").value = btn.getAttribute("data-value");
  });
});

document.getElementById("registrationForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    Name: document.getElementById("name").value,
    NameUpper: document.getElementById("name").value.toUpperCase(),
    Email: document.getElementById("email").value,
    Gender: document.getElementById("gender").value,
    PracticingFromMonth: document.getElementById("month").value,
    PracticingFromYear: document.getElementById("year").value,
  };

  const res = await fetch("/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

if (res.ok) {
  localStorage.setItem("registeredDoctor", JSON.stringify(data)); // Save the form data
  alert("Doctor Registered!");
  window.location.href = "dashboard.html";
}


});
