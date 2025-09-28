import { Router } from "express";
import * as activityController from "../controllers/activityController";
import { requireAuth } from "../middlewares/authMiddleware";

const router = Router();
router.get("/me", requireAuth, activityController.getMyActivity);
export default router;
