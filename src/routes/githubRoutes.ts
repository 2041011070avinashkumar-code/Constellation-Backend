import { Router } from "express";
import * as githubController from "../controllers/githubController";
import { requireAuth } from "../middlewares/authMiddleware";

const router = Router();
router.post("/link", requireAuth, githubController.oauthLink);

export default router;
