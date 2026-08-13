const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Parse form data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Paths
const frontendPath = path.join(__dirname, "..", "Frontend");
const htmlPath = path.join(frontendPath, "html");
const cssPath = path.join(frontendPath, "css");

// Serve CSS
app.use("/css", express.static(cssPath));

// Home
app.get("/", (req, res) => {
  res.sendFile(path.join(htmlPath, "home.html"));
});

// Login
app.get("/login", (req, res) => {
  res.sendFile(path.join(htmlPath, "login.html"));
});

// Signup
app.get("/signup", (req, res) => {
  res.sendFile(path.join(htmlPath, "signup.html"));
});

// About
app.get("/about", (req, res) => {
  res.sendFile(path.join(htmlPath, "about.html"));
});

// Login form
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  console.log("Login attempt:", email);

  if (!email || !password) {
    return res.status(400).send("Email and password are required.");
  }

  res.send("Login successful!");
});

// Signup form
app.post("/signup", (req, res) => {
  const { firstName, lastName, email, password } = req.body;

  console.log("Signup:", {
    firstName,
    lastName,
    email
  });

  if (!firstName || !lastName || !email || !password) {
    return res.status(400).send("All fields are required.");
  }

  res.send("Account created successfully!");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
