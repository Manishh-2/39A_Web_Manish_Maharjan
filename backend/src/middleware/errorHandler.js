export function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }
  
  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(413).json({ message: "File is too long" });
  }

  if (err.code === "LIMIT_UNEXPECTED_FILE") {
    return res.status(400).json({ message: "Unexpected file field" });
  }

  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }

  if (err.type === "entity.too.large") {
    return res.status(413).json({ message: "Request payload is too large" });
  }

  if (err.name === "JsonWebTokenError" || err.name === "TokenExpiredError") {
    return res.status(401).json({ message: "Invalid or expired token" });
  }

  if (err.code === "23505") {
    return res.status(409).json({ message: "Record already exists" });
  }

  const status = err.status || err.statusCode || 500;
  if (status >= 500) {
    console.error(err);
  }

  return res.status(status).json({
    message: status < 500 ? err.message : "Something went wrong on the server",
  });
}