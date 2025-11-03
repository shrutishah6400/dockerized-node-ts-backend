import { NextFunction, Request, Response } from "express";
import { ResponseHandler } from "../utils/responseHandler";

export const authorizedRoles = (...allowedRoles: string[] | any) => {
  return (req: Request | any, res: Response, next: NextFunction) => {
    if (!req.user) {
      return ResponseHandler.error(res, "Unauthorized Request.", [], 401);
    }
    if (!allowedRoles.includes(req.user.role)) {
      return ResponseHandler.error(res, "Forbidden: You don't have permission.", [], 403);
    }

    next();
  };
};