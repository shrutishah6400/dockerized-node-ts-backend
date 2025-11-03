import express from "express";
import dotenv from "dotenv";
import { AppDataSource } from "./modules/users/repositories/users.repositories.js";
dotenv.config();
const app = express();
app.use(express.json());
app.use((req, res, next) => {
    console.log(`${req.method} ${req.path}`);
    next();
});
app.get('/', (req, res) => {
    res.json({
        status: "Server is running",
        message: "health check",
        timestamp: new Date().toISOString()
    });
});
AppDataSource.initialize().then(() => {
    console.log("Data Source Initialize.");
}).catch((error) => {
    console.log('error :', error);
});
app.listen(process.env.PORT, () => {
    console.log(`Server is running port : ${process.env.PORT}`);
});
export default app;
