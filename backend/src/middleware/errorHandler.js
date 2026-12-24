import multer from "multer";

export function errorHandler(err, req, res, next) {
  // Invalid JSON
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({
      message: "Invalid JSON in request body",
    });
  }

  // Duplicate database records
  if (err.code === "23505") {
    return res.status(409).json({
      message: "Record already exists",
    });
  }

  // Multer upload errors
  if (err instanceof multer.MulterError) {
    if (err.code === "LIMIT_FILE_SIZE") {
      return res.status(413).json({
        message: "File size exceeds the allowed limit",
      });
    }

    return res.status(400).json({
      message: "Invalid file upload",
    });
  }

  const status = err.status || 500;

  if (status >= 500) {
    console.error(err);
  }

  return res.status(status).json({
    message:
      status < 500
        ? err.message
        : "Something went wrong on the server",
  });
}