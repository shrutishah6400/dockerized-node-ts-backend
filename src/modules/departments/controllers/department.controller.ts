import { NextFunction, Request, Response } from "express";
import { User } from "../../users/entity/users.entity";
import { DepartmentService } from "../services/departments.service";

export class DepartmentController {
  public static async createDepartment(
    req: Request | any,
    res: Response,
    next: NextFunction
  ) {
    try {
      return await DepartmentService.createUser(req, res);
    } catch (error) {
      next(error);
    }
  }

  public static async getAllDepartments(
    req: Request | any,
    res: Response,
    next: NextFunction
  ) {
    try {
      return await DepartmentService.getAllDepartments(req, res);
    } catch (error) {
      next(error);
    }
  }

  public static async getDepartments(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      return await DepartmentService.getHirechy(req, res);
    } catch (error) {
      next(error);
    }
  }

  public static async getDepartment(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      return await DepartmentService.getDepartment(req, res);
    } catch (error) {
      next(error);
    }
  }

  public static async editDepartment(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      return await DepartmentService.editDepartment(req, res);
    } catch (error) {
      next(error);
    }
  }

  public static async deleteDepartment(req: Request, res: Response, next: NextFunction) {
    try {
      return await DepartmentService.deleteDepartment(req, res);
    } catch (error) {
      next(error);
    }
  }
}
