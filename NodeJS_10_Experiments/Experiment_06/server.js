const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();
const pages = path.join(__dirname, "pages");

function serve(file) {
  return (req, res) => {
    fs.readFile(path.join(pages, file), "utf8", (err, html) => {
      if (err) return res.status(500).send("Could not load page.");
      res.type("html").send(html);
    });
  };
}
app.get("/", serve("index.html"));
app.get("/about", serve("about.html"));
app.get("/contact", serve("contact.html"));
app.use((req, res) => res.status(404).send("404 - Page not found"));
app.listen(3003, () => console.log("HTML server: http://localhost:3003"));
