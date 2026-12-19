export function notFound(req, res, next) {
  res.status(404).json({
    error: "Route not found"
  });
}

export function errorHandler(err, req, res, next) {
  console.error(err);

  // Handle malformed JSON
  if (
    err instanceof SyntaxError &&
    err.status === 400 &&
    "body" in err
  ) {
    return res.status(400).json({
      error: "Invalid JSON format"
    });
  }

  const statusCode = err.statusCode || 500;

  const message = statusCode === 500
    ? "Internal server error"
    : err.message;

  res.status(statusCode).json({
    error: message
  });
}