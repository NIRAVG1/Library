const express = require('express');
const router = express.Router();


const { isLoggedIn } = require("../middleware/auth");


/* GET home page. */
router.get("/", isLoggedIn, function (req, res) {
  res.render("index", { title: "Local Library" });
});


module.exports = router;
