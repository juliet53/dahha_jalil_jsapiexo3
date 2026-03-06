import express from "express";
import {
  getAllRatings,
  getRatingById,
  createRating,
  updateRating,
  deleteRating,
} from "./rating.controller.js";

const router = express.Router();

router.get("/", getAllRatings);
router.get("/:id", getRatingById);
router.post("/", createRating);
router.patch("/:id", updateRating);
router.delete("/:id", deleteRating);

export default router;
