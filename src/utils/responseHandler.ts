import { Response } from "express";

export class ResponseHandler {
  static success (res: Response, message: string, data: any = [], status: 200) {
     return res.status(status).json({
      success: true,
      message,
      data,
      error: [],
    });
  }

  static error(res: Response, message: string, error: any = [], status = 400) {
    return res.status(status).json({
      success: false,
      message,
      data: [],
      error,
    });
  }
}