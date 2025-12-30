var createError = require("http-errors");
var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");

const session = require("express-session");
const passport = require("passport");
require("./config/passport")(passport);

const indexRouter = require("./routes/index");
const usersRouter = require("./routes/users");
const catalogRouter = require("./routes/catalog");

var app = express();

// view engine setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "pug");

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

/* 🔐 SESSION MUST COME BEFORE ROUTES */
app.use(
  session({
    secret: process.env.SESSION_SECRET || "super-secret-key",
    resave: false,
    saveUninitialized: false
  })
);

/* 🔐 PASSPORT MUST COME BEFORE ROUTES */
app.use(passport.initialize());
app.use(passport.session());


/* ✅ ROUTES AFTER AUTH MIDDLEWARE */
app.use("/", indexRouter);
app.use("/users", usersRouter);
const { isLoggedIn } = require("./middleware/auth");

app.use("/catalog", isLoggedIn, catalogRouter);


// catch 404
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};
  res.status(err.status || 500);
  res.render("error");
});

module.exports = app;
