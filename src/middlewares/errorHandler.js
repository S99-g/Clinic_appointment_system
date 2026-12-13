function errorHandler(err, req, res, next) {
  console.error(err);
  const status = err.statusCode || 500;
  res.status(status).render("errors/500", { message: err.message || "Something went wrong" });
}

module.exports = { errorHandler };