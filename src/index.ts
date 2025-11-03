import express from "express";
import dotenv from "dotenv";
import { initializeDB } from "../src/config/db.config.ts";
import v1Routes from "./v1Router.ts";
import { errorHandler } from "./middleware/error.middleware.ts";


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

app.use('/api/v1', v1Routes);

app.use(errorHandler);
await initializeDB();

// AppDataSource.initialize().then(() => {
//   console.log("Data Source Initialize.");
// }).catch((error) =>{
//   console.log('error :', error);
// });

app.listen(process.env.PORT, () => {
  console.log(`Server is running port : ${process.env.PORT}`)
})

export default app;