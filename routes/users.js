var express = require("express");
var passport = require("passport");
var bcrypt = require("bcrypt");
var User = require("../models/user");

var router = express.Router();

/* GET signup page */
router.get("/signup", function (req, res) {
  res.render("signup");
});

/* POST signup */
router.post("/signup", async function (req, res) {
  try {
    const hashedPassword = await bcrypt.hash(req.body.password, 10);

    const user = new User({
      username: req.body.username,
      password: hashedPassword
    });

    await user.save();
    res.redirect("/users/login");
  } catch (err) {
    console.error(err);
    res.redirect("/users/signup");
  }
});

/* GET login page */
router.get("/login", function (req, res) {
  res.render("login");
});

/* POST login */
router.post(
  "/login",
  passport.authenticate("local", {
    successRedirect: "/catalog",
    failureRedirect: "/users/login"
  })
);

/* Logout */
router.get("/logout", function (req, res, next) {
  req.logout(function (err) {
    if (err) return next(err);
    res.redirect("/users/login");
  });
});

module.exports = router;
