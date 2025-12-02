const express = require("express");
const app = express();
const port = 3000;

console.log("File loaded: index.js"); // just to check correct file is running

app.get("/", (req, res) => {
  console.log("GET / called");
  res.send("Hello World!");
});

app.get("/youtube", (req, res) => {
  console.log("GET /youtube called");
  res.send("<h2>chai aur code</h2>");
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});


