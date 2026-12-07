import express from "express";
import httpError from "./middleware/httpError.js";
import connectDB from "./config/DB.js";
import dotenv from "dotenv";
import AuthRoutes from "./routes/AuthRoutes.js";
import session from "express-session";
import passport from "./config/passport.js";
import checkAuth from "./middleware/cheakAuth.js";

dotenv.config({ path: "./.env" });

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false,
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000,
      sameSite: "lax",
    },
  }),
);

app.set("view engine", "ejs");

app.use(passport.initialize());
app.use(passport.session());

app.use("/auth", AuthRoutes);

app.get("/", (req, res) => {
  res.render("home", {
    user: req.user,
  });
});

app.get("/profile", checkAuth, (req, res) => {
  res.render("profile", {
    user: req.user,
  });
});

app.use((req, res, next) => {
  next(new httpError("requested route not found", 404));
});

app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  res.status(error.statusCode || 500).json({
    message: error.message || "internal server error",
  });
});

const port = process.env.PORT || 5000;

async function startServer() {
  try {
    const connect = await connectDB();

    if (!connect) {
      throw new Error("Failed to connect DB");
    }

    app.listen(port, () => {
      console.log(`server is running on port ${port}`);
    });
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
}

startServer();
