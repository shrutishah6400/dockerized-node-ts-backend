import Router from "express";
import { verifyToken } from "../../../middleware/jwt.middleware";
import { authorizedRoles } from "../../../middleware/role.middleware";
import { DepartmentController } from "../controllers/department.controller";

const router = Router();

router.get("/", (req, res) => {
  res.json({
    message: "V1 Department Health Check..!!",
    status: "success",
  });
});

router.post(
  "/department-create",
  verifyToken,
  authorizedRoles("admin"),
  DepartmentController.createDepartment as any
);

router.get(
  "/department-list",
  verifyToken,
  DepartmentController.getAllDepartments as any
);

router.get(
  "/department-hierarchy-list",
  verifyToken,
  DepartmentController.getDepartments as any
);

router.get("/:id", verifyToken, DepartmentController.getDepartment as any);

router.put(
  "/department-update",
  verifyToken,
  DepartmentController.editDepartment as any
);

router.delete(
  "/department-delete/:id",
  verifyToken,
  DepartmentController.deleteDepartment
);

export default router;
