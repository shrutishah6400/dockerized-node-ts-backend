import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import { NextFunction, Request, Response } from "express";

import { User } from "../entity/users.entity.ts";
import AppDataSource from "../../../config/db.config.ts";
import { comparePassword, hashPassword } from "../../../utils/bcrypt.ts";
import { ResponseHandler } from "../../../utils/responseHandler.ts";

dotenv.config();

const userRepo = AppDataSource.getRepository(User);

export class UserController {
  public static async createUser(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const user = req.body;
      user.password = await hashPassword(user.password);
      const findUser = await userRepo.query(
        `select * from "user" where email = $1`,
        [user.email]
      );
      if (findUser[0] || findUser.length !== 0) {
        return ResponseHandler.error(res, "User Already Exists", [], 400);
      }
      const createUser = await userRepo.query(
        `Insert into "user" (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING *`,
        [user.name, user.email, user.password, user.role]
      );
      return ResponseHandler.success(
        res,
        "User Saved Success.",
        createUser,
        200
      );
    } catch (error) {
      console.log(error);
      next(error);
    }
  }

  public static async Login(req: Request, res: Response, next: NextFunction) {
    try {
      const user = req.body;
      const findUser = await userRepo.query(
        `select * from "user" where email = $1`,
        [user.email]
      );

      if (!findUser || findUser.length === 0) {
        return res.status(401).json({
          message: "User not found.",
          error: [],
          data: [],
        });
      }

      const hashPassword = await comparePassword(
        user.password,
        findUser[0].password
      );
      console.log(hashPassword);
      if (!hashPassword) {
        return res.status(401).json({
          message: "Incorrect password or email.",
          error: [],
          data: [],
        });
      }

      const token: any = await jwt.sign(
        { id: findUser[0].id },
        process.env.JWT_SECRET as string,
        { expiresIn: "1h" }
      );

      if (token) {
        return res.status(200).json({
          message: "User Login Successfully.",
          data: {
            id: findUser[0].id,
            name: findUser[0].name,
            email: findUser[0].email,
            token: token,
          },
        });
      }
    } catch (error) {
      next(error);
    }
  }
}
