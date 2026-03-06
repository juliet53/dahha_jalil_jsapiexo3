import express from "express";
import { createApiKey } from "./apikey.controller.js";

const router = express.Router();

router.post("/", createApiKey);

export default router;
