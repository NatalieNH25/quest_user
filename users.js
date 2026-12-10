const express = require("express");
const router = express.Router();

// Uploaded users are stored in this array for the duration of the server session.
const users = [];
let nextId = 1;

router.get("/", (req, res) => {
  res.render("users/list", { users });
});

router.get("/new", (req, res) => {
  res.render("users/new");
});

router.post("/", (req, res) => {
  const { firstName, lastName, gender, age } = req.body;
  const numericAge = Number(age);

  if (
    typeof firstName !== "string" || !firstName.trim() ||
    typeof lastName !== "string" || !lastName.trim() ||
    typeof gender !== "string" || !gender.trim() ||
    age === undefined || age === "" ||
    !Number.isInteger(numericAge) || numericAge < 0 || numericAge > 130
  ) {
    return res.status(400).send("Please enter a valid first name, last name, gender, and age.");
  }

  users.push({
    id: nextId++,
    firstName: firstName.trim(),
    lastName: lastName.trim(),
    gender: gender.trim(),
    age: numericAge
  });

  res.redirect("/users");
});

router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.find((item) => item.id === id);

  if (!user) {
    return res.status(404).send("User not found.");
  }

  res.render("users/show", { user });
});

module.exports = router;
