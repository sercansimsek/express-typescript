import express from "express";
import type { Router } from "express";

import { getPet, getPets } from "../controllers/petsController";
import { pleaseAuth, validateNumericId } from "../middleware/petsMiddleware";

export const petRouter: Router = express.Router();

petRouter.get("/", getPets);

petRouter.get("/:id", validateNumericId, pleaseAuth, getPet);
