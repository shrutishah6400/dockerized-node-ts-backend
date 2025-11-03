import Router from "express";
import userRoutes from "./modules/users/routes/users.routes.ts";
import departmentRoutes from "./modules/departments/routes/department.routes.ts";
const router = Router();

// router.get("/", (req, res) => {
//  res.json({
//   message: "V1 Health Check..!!",
//   status: "success"
//  })
// });

router.use('/user', userRoutes);
router.use('/department', departmentRoutes);

export default router;