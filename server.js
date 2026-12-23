
const express = require("express");

const app = express();

app.use(express.json());
app.use(express.static("public"));

app.get("/api/status", (req, res) => {
  res.json({
    name: "TIMI GAMING AI",
    status: "ONLINE",
    message: "Your gaming assistant is ready!"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("TIMI GAMING AI running on port " + PORT);
});
