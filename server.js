const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

const DATA_FILE = path.join(__dirname, "doctors.json");

app.post("/register", (req, res) => {
  const newDoctor = {
    id: crypto.randomUUID(),
    ...req.body,
  };

  let doctors = [];
  if (fs.existsSync(DATA_FILE)) {
    doctors = JSON.parse(fs.readFileSync(DATA_FILE));
  }

  doctors.push(newDoctor);
  fs.writeFileSync(DATA_FILE, JSON.stringify(doctors, null, 2));
  res.status(201).json(newDoctor);
});

app.get("/doctors", (req, res) => {
  if (!fs.existsSync(DATA_FILE)) {
    return res.json([]);
  }
  const doctors = JSON.parse(fs.readFileSync(DATA_FILE));
  res.json(doctors);
});

app.get("/doctors/:id", (req, res) => {
  const doctors = JSON.parse(fs.readFileSync(DATA_FILE));
  const doctor = doctors.find(d => d.id === req.params.id);
  if (!doctor) return res.status(404).send("Doctor not found");
  res.json(doctor);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
