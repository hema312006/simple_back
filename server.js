const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Backend is running on Render 🚀");
});

app.get("/api/data", (req, res) => {
  res.json({
    name: "Hemalatha",
    course: "AI",
    platform: "Render"
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server started"));