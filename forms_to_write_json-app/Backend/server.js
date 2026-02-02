const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const FILE = "data.json";

app.post("/add-user", (req, res) => {
  const newUser = req.body;

  fs.readFile(FILE, "utf8", (err, data) => {
    const users = data ? JSON.parse(data) : [];

    users.push(newUser);

    fs.writeFile(FILE, JSON.stringify(users, null, 2), () => {
      res.json({ message: "User saved successfully" });
    });
  });
});

app.get("/users", (req, res) => {
  fs.readFile(FILE, "utf8", (err, data) => {
    res.json(JSON.parse(data));
  });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
