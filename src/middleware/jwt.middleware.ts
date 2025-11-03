import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import AppDataSource from "../config/db.config";
import { User } from "../modules/users/entity/users.entity";

dotenv.config();
const userRepo = AppDataSource.getRepository(User);

export const verifyToken = async(req: Request | any, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers["authorization"];
    if (!authHeader) {
      return res.status(401).json({ message: "No token provided or invalid format" });
    }
     
    const token = authHeader.split(" ")[1];
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);
    const [findUser] = await userRepo.query(`Select * from "user" where id = $1`, [decoded?.id]);
    req.user = findUser;
  
    next();
  } catch (err) {
    res.status(401).json({message: "Unauthorized error."});
  }
}