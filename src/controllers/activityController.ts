import { Request, Response } from "express";
import Activity from "../models/Activity";

export async function getMyActivity(req: Request, res: Response) {
  const userId = (req as any).userId;
  const activities = await Activity.find({ userId }).sort({ timestamp: -1 }).limit(500);
  res.json(activities);
}
