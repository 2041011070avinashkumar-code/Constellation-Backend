import { Router } from "express";
import * as projectController from "../controllers/projectController";
import { requireAuth } from "../middlewares/authMiddleware";

const router = Router();
router.get("/", requireAuth, projectController.listMyProjects);
export default router;
