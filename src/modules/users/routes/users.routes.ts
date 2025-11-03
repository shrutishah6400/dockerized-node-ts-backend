import Router from "express";
import { UserController } from "../controllers/users.controller.ts";
import { verifyToken } from "../../../middleware/jwt.middleware.ts";
import { authorizedRoles } from "../../../middleware/role.middleware.ts";

const router = Router();

router.get("/", (req, res) => {
  res.json({
    message: "V1 Health Check..!!",
    status: "success"
  })
});

router.post('/signup', UserController.createUser);

router.post('/user-create', verifyToken, authorizedRoles("user"), UserController.createUser);

router.post('/login', UserController.Login);

export default router;