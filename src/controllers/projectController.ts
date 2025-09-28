import { Request, Response } from "express";
import Project from "../models/Project";

export async function listMyProjects(req: Request, res: Response) {
  const userId = (req as any).userId;
  const projects = await Project.find({ userId }).sort({ updatedAt: -1 }).limit(200);
  res.json(projects);
}
