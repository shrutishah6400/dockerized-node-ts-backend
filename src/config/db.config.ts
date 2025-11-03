import "reflect-metadata";
import { DataSource } from "typeorm";
import { SnakeNamingStrategy } from "typeorm-naming-strategies";
import dotenv from "dotenv";
import { User } from "../modules/users/entity/users.entity";
import { Departments } from "../modules/departments/entity/department.entity";

dotenv.config();

const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || "5432"),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  entities: [User, Departments],
  // migrations: "",
  synchronize: true,
  logging: false,
  namingStrategy: new SnakeNamingStrategy(),
});

export const initializeDB = async () => {
  try {
    await AppDataSource.initialize();
    console.log("Database connected successfully!");
  } catch (err) {
    console.error("Database connection error:", err);
    throw err;
  }
};

export default AppDataSource;

