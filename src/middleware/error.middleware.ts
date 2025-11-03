import { Request, Response, NextFunction } from "express";
import { CustomError } from "../utils/customError.ts";
import { ResponseHandler } from "../utils/responseHandler.ts";

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (err instanceof CustomError) {
    return ResponseHandler.error(res, err.message, [], err.statusCode);
  }

  if (err.name === "QueryFailedError") {
    return ResponseHandler.error(res, "Database query error", [err.message], 500);
  }

  if (err.name === "ValidationError") {
    return ResponseHandler.error(res, "Validation error", [err.message], 400);
  }

  return ResponseHandler.error(res, "Internal Server Error", [err.message || err], 500);
};
