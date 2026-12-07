
const checkAuth = (req, res, next) => {
  try {
    if (!req.isAuthenticated()) {
      return res.redirect("/auth/login");
    }

    return next();
  } catch (error) {
    return next(error);
  }
};

export default checkAuth;
