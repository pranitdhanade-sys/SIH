const express = require("express");
const path = require("path");
const session = require("express-session");
require("dotenv").config();

const authRouter = require("./routes/auth");

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// Parse form data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(
  session({
    secret: process.env.SESSION_SECRET || "development-only-secret-change-me",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 1000 * 60 * 60 * 24
    }
  })
);

// Paths
const frontendPath = path.join(__dirname, "..", "Frontend");
const htmlPath = path.join(frontendPath, "html");
const cssPath = path.join(frontendPath, "css");

// Serve CSS
app.use("/css", express.static(cssPath));
app.use("/js", express.static(path.join(frontendPath, "js")));

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api/auth", authRouter);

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

app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found." });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
