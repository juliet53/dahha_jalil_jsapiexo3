import express from "express";
import {
  getAllRatings,
  getRatingById,
  createRating,
  updateRating,
  deleteRating,
} from "./rating.controller.js";
import { validateBody } from "../../core/middlewares/validate.js";
import { ratingSchema } from "./rating.schema.js";

const router = express.Router();

router.get("/", getAllRatings);
router.get("/:id", getRatingById);
router.post("/", validateBody(ratingSchema), createRating);
router.patch("/:id", validateBody(ratingSchema), updateRating);
router.delete("/:id", deleteRating);

export default router;
