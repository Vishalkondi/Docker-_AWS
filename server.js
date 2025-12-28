const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.json({ message: "Docker app deployed on AWS EC2!" });
});

app.listen(3000, () => console.log("Server running on port 3000"));
