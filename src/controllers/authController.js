const { validationResult } = require("express-validator");
const authService = require("../services/authService");

function getLogin(req, res) {
  res.render("auth/login");
}

async function postLogin(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    req.flash("error", errors.array()[0].msg);
    return res.redirect("/login");
  }

  const { identifier, password } = req.body;

  const user = await authService.login(identifier, password);
  if (!user) {
    req.flash("error", "Invalid credentials");
    return res.redirect("/login");
  }

  req.session.user = user;

  if (user.role === "ADMIN") return res.redirect("/admin/dashboard");
  if (user.role === "RECEPTIONIST") return res.redirect("/reception/dashboard");
  if (user.role === "DOCTOR") return res.redirect("/doctor/dashboard");
  return res.redirect("/login");
}

function postLogout(req, res) {
  req.session.destroy(() => {
    res.redirect("/login");
  });
}

module.exports = { getLogin, postLogin, postLogout };