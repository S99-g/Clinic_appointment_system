require("dotenv").config();

const express = require("express");
const path = require("path");
const session = require("express-session");
const pgSession = require("connect-pg-simple")(session);
const flash = require("connect-flash");
const methodOverride = require("method-override");
const helmet = require("helmet");
const morgan = require("morgan");

const { pool } = require("./config/dbConfig");
const { errorHandler } = require("./middlewares/errorHandler");

const authRoutes = require("./routes/authRoutes");
const departmentRoutes = require("./routes/departmentRoutes");
const doctorRoutes = require("./routes/doctoreRoutes");
const patientRoutes = require("./routes/patientRoutes");
const serviceRoutes = require("./routes/serviceRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(helmet());
app.use(morgan("dev"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

app.use(
  session({
    store: new pgSession({ pool, tableName: "session" }),
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true },
  })
);

app.use(flash());

// expose session user + flash to all views
app.use((req, res, next) => {
  res.locals.currentUser = req.session?.user || null;
  res.locals.flashSuccess = req.flash("success");
  res.locals.flashError = req.flash("error");
  next();
});

app.get("/", (req, res) => {
  if (!req.session?.user) return res.redirect("/login");
  const role = req.session.user.role;
  if (role === "ADMIN") return res.redirect("/admin/dashboard");
  if (role === "RECEPTIONIST") return res.redirect("/reception/dashboard");
  if (role === "DOCTOR") return res.redirect("/doctor/dashboard");
  return res.redirect("/login");
});

// dashboards (simple placeholders)
app.get("/admin/dashboard", (req, res) => res.render("dashboards/adminDashboard"));
app.get("/reception/dashboard", (req, res) => res.render("dashboards/receptionDashboard"));
app.get("/doctor/dashboard", (req, res) => res.render("dashboards/doctoreDashboard"));


app.use(authRoutes);
app.use(departmentRoutes);
app.use(doctorRoutes);
app.use(patientRoutes);
app.use(serviceRoutes);
app.use(appointmentRoutes);

app.use(errorHandler);

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on http://localhost:${port}`));