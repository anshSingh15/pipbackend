require('dotenv').config()
const express = require("express");
const app = express();
const port = 3000;

console.log("File loaded: index.js");

app.get("/", (req, res) => {
  console.log("GET /");
  res.send("Hello from Ansh's first Node project!");
});

app.get("/youtube", (req, res) => {
  console.log("GET /youtube");
  res.send("<h1>Chai aur code from /youtube route</h1>");
});

app.listen(process.env.PORT, () => {
  console.log(`Server running at http://localhost:${port}`);
});


