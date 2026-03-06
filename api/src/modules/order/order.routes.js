import express from "express";
import {
  getAllOrders,
  getOrderById,
  createOrder,
  updateOrder,
  deleteOrder,
} from "./order.controller.js";
import { validateBody } from "../../core/middlewares/validate.js";
import { orderSchema } from "./order.schema.js";

const router = express.Router();

router.get("/", getAllOrders);
router.get("/:id", getOrderById);
router.post("/", validateBody(orderSchema), createOrder);
router.patch("/:id", validateBody(orderSchema), updateOrder);
router.delete("/:id", deleteOrder);

export default router;
