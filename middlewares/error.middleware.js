function notFound(_req, res, _next) {
  res.status(404).json({ message: "Route not found" });
}

function errorHandler(err, _req, res, _next) {
  // eslint-disable-next-line no-console
  console.error(err);
  const status = err.status || 500;
  const message = err.message || "Something went wrong";
  res.status(status).json({ message });
}

export { notFound, errorHandler };
