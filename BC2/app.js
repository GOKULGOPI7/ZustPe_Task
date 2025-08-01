// backend2/app.js
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/calculate-age", (req, res) => {
  const { dob } = req.body;
  const birth = new Date(dob);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  res.json({ age });
});

app.listen(5000, () => {
  console.log("✅ Age Server running on http://localhost:5000");
});
