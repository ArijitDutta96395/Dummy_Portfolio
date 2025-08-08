const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3001;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));

// View engine setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Static files (CSS, images, JS from views/assets)
app.use("/assets", express.static(path.join(__dirname, "views", "assets")));

// Redirect root to login
app.get("/", (req, res) => {
    res.redirect("/login");
});

// Login routes
app.get("/login", (req, res) => {
    res.render("login", { error: null });
});

app.post("/login", (req, res) => {
    const { username, password } = req.body;
    if (username === "admin" && password === "paas") {
        res.render("index"); // show home page after login
    } else {
        res.render("login", { error: "Invalid username or password" });
    }
});

// Static HTML routes
app.get("/about", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "about.html"));
});

app.get("/work", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "work.html"));
});

app.get("/contact", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "contact.html"));
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
