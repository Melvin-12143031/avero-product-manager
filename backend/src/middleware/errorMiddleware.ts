import type { ErrorRequestHandler } from "express";
import AppError from "../utils/AppError.js";

const errorMiddleware: ErrorRequestHandler = (error, req, res, next) => {
  if (error instanceof AppError) {
    return res.status(error.statusCode).json({
      message: error.message,
    });
  }

  console.error("Unexpected error:", error);

  res.status(500).json({
    message: "Internal server error",
  });
};

export default errorMiddleware;
