import express from "express";
import { createApiKey } from "./apikey.controller.js";
import { validateBody } from "../../core/middlewares/validate.js";
import { apikeySchema } from "./apikey.schema.js";

const router = express.Router();

router.post("/", validateBody(apikeySchema), createApiKey);

export default router;
