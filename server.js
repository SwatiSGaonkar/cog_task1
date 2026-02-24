const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 3000;

// Set view engine
app.set("view engine", "ejs");

// Static files (CSS)
app.use(express.static(path.join(__dirname, "public")));

// Parse form data
app.use(bodyParser.urlencoded({ extended: true }));

// Home route — show form
app.get("/", (req, res) => {
  res.render("form");
});

// Handle form submission
app.post("/submit", (req, res) => {
  const { name, email } = req.body;

  res.render("result", { name, email });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});