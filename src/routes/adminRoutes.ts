import { Router } from "express";
import * as adminController from "../controllers/adminController";
import { requireAuth, requireAdmin } from "../middlewares/authMiddleware";

const router = Router();
router.get("/search-people", requireAuth, requireAdmin, adminController.findTopPeople);
export default router;
