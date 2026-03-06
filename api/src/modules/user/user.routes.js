import express from "express";
import {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} from "./user.controller.js";
import { userSchema } from "./user.schema.js";
import { validateBody } from "../../core/middlewares/validate.js";

const router = express.Router();

router.get("/", getAllUsers);
router.get("/:id", getUserById);
router.post("/", validateBody(userSchema), createUser);
router.patch("/:id", validateBody(userSchema), updateUser);
router.delete("/:id", deleteUser);

export default router;
